import express from 'express';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractText } from '../services/pdfExtractor.js';
import { analyzeDocument } from '../services/groqService.js';
import { storeDocument, deleteDocument } from '../services/vectorStore.js';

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
  try {
    if (!req.files || req.files.length === 0) return res.status(400).json({ error: 'No files provided' });

    const results = [];
    const errors = [];

    for (const file of req.files) {
      try {
        const docId = uuidv4();
        const text = await extractText(file.buffer, file.originalname);

        if (!text.trim()) {
          errors.push({ filename: file.originalname, error: 'Could not extract text' });
          continue;
        }

        const analysis = await analyzeDocument(text);
        storeDocument(docId, text, { filename: file.originalname });

        const db = loadDB();
        db[docId] = {
          id: docId,
          filename: file.originalname,
          status: 'COMPLETED',
          uploadedAt: new Date().toISOString(),
          analysis,
          textSnippet: text.slice(0, 300),
        };
        saveDB(db);
        results.push(db[docId]);
      } catch (err) {
        console.error(`Upload error for ${file.originalname}:`, err);
        errors.push({ filename: file.originalname, error: err.message });
      }
    }

    res.json({ documents: results, errors, count: results.length });
  } catch (err) {
    console.error('Upload error:', err);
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

router.delete('/:id', (req, res) => {
  const db = loadDB();
  if (!db[req.params.id]) return res.status(404).json({ error: 'Not found' });
  deleteDocument(req.params.id);
  delete db[req.params.id];
  saveDB(db);
  res.json({ message: 'Deleted' });
});

export default router;
