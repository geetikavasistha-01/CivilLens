import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORE_FILE = path.join(__dirname, '../db/vectorStore.json');

const loadStore = () => {
  try {
    if (fs.existsSync(STORE_FILE)) {
      return JSON.parse(fs.readFileSync(STORE_FILE, 'utf-8'));
    }
  } catch { }
  return {};
};

const saveStore = (data) => {
  fs.mkdirSync(path.dirname(STORE_FILE), { recursive: true });
  fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2));
};

export const storeDocument = (docId, text, metadata) => {
  const store = loadStore();
  const chunks = [];
  for (let i = 0; i < Math.min(text.length, 20000); i += 1000) {
    chunks.push(text.slice(i, i + 1000));
  }
  store[docId] = { chunks, metadata };
  saveStore(store);
};

export const getRelevantChunks = (docId, question, n = 3) => {
  const store = loadStore();
  if (!store[docId]) return '';
  const questionWords = new Set(question.toLowerCase().split(/\s+/));
  const scored = store[docId].chunks
    .map(chunk => ({
      chunk,
      score: [...new Set(chunk.toLowerCase().split(/\s+/))]
        .filter(w => questionWords.has(w)).length
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map(s => s.chunk);
  return scored.join('\n\n');
};

export const deleteDocument = (docId) => {
  const store = loadStore();
  delete store[docId];
  saveStore(store);
};
