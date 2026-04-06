import express from 'express';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractText } from '../services/pdfExtractor.js';
import { analyzeDocument } from '../services/groqService.js';
import { saveDocument, deleteDocument, getAllDocuments } from '../db/documentsDb.js';
import { storeDocumentChunks, deleteDocumentChunks } from '../services/chromaService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.join(__dirname, '../db/documents.json');
const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();

const loadDB = () => {
  try {
    fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
    if (fs.existsSync(DB_FILE)) return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  } catch { }
  return {};
};

const saveDB = (data) => {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

router.post('/upload', upload.array('files', 10), async (req, res) => {
  console.log('[UPLOAD] Received upload request');
  console.log('[UPLOAD] Files:', req.files?.length || 0);
  console.log('[UPLOAD] Content-Type:', req.headers['content-type']);
  
  try {
    if (!req.files || req.files.length === 0) {
      console.log('[UPLOAD] No files provided');
      return res.status(400).json({ error: 'No files provided' });
    }

    const results = [];
    const errors = [];

    for (const file of req.files) {
      try {
        console.log(`[UPLOAD] Processing file: ${file.originalname}`);
        const docId = uuidv4();
        const text = await extractText(file.buffer, file.originalname);

        if (!text.trim()) {
          errors.push({ filename: file.originalname, error: 'Could not extract text' });
          continue;
        }

        console.log(`[UPLOAD] Analyzing document...`);
        const analysis = await analyzeDocument(text);
        
        const db = loadDB();
        db[docId] = {
          id: docId,
          filename: file.originalname,
          status: 'COMPLETED',
          uploadedAt: new Date().toISOString(),
          analysis,
          textSnippet: text.slice(0, 300),
          textLength: text.length
        };
        saveDB(db);
        
        // Also save to documentsDb for compatibility
        try {
          saveDocument(db[docId]);
          console.log(`[UPLOAD] Document saved to documentsDb: ${docId}`);
        } catch (dbErr) {
          console.error(`[UPLOAD] Error saving to documentsDb:`, dbErr);
          throw dbErr;
        }
        
        // Store chunks in vector store for semantic search
        try {
          console.log(`[UPLOAD] Storing document chunks in vector store...`);
          await storeDocumentChunks(docId, text, {
            filename: file.originalname,
            uploadedAt: db[docId].uploadedAt
          });
          console.log(`[UPLOAD] Chunks stored successfully`);
        } catch (vectorErr) {
          console.error(`[UPLOAD] Error storing chunks:`, vectorErr);
          // Don't throw here - continue with the upload even if vector store fails
        }
        
        results.push(db[docId]);
        console.log(`[UPLOAD] Document saved: ${docId}`);
      } catch (err) {
        console.error(`[UPLOAD] Error for ${file.originalname}:`, err);
        errors.push({ filename: file.originalname, error: err.message });
      }
    }

    console.log(`[UPLOAD] Complete. Success: ${results.length}, Errors: ${errors.length}`);
    res.json({ documents: results, errors, count: results.length });
  } catch (err) {
    console.error('[UPLOAD] Fatal error:', err);
    res.status(500).json({ error: err.message });
  }
});

router.get('/', (req, res) => {
  try {
    res.json(Object.values(loadDB()));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  const db = loadDB();
  if (!db[req.params.id]) return res.status(404).json({ error: 'Not found' });
  res.json(db[req.params.id]);
});

router.delete('/:id', async (req, res) => {
  const db = loadDB();
  if (!db[req.params.id]) return res.status(404).json({ error: 'Not found' });
  
  // Delete from both stores
  deleteDocument(req.params.id);
  delete db[req.params.id];
  saveDB(db);
  
  // Delete chunks from vector store
  try {
    await deleteDocumentChunks(req.params.id);
  } catch (err) {
    console.error('Error deleting chunks from vector store:', err);
  }
  
  res.json({ message: 'Deleted' });
});

export default router;
