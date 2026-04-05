import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getRelevantChunks } from '../services/vectorStore.js';
import { answerQuestion } from '../services/groqService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.join(__dirname, '../db/documents.json');
const router = express.Router();

router.post('/ask', async (req, res) => {
  try {
    const { document_id, question } = req.body;
    if (!document_id || !question) {
      return res.status(400).json({ error: 'document_id and question required' });
    }
    const db = fs.existsSync(DB_FILE)
      ? JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'))
      : {};
    if (!db[document_id]) return res.status(404).json({ error: 'Document not found' });

    const relevantText = getRelevantChunks(document_id, question) || db[document_id].textSnippet || '';
    const answer = await answerQuestion(relevantText, question);
    res.json({ answer, document_id });
  } catch (err) {
    console.error('Query error:', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
