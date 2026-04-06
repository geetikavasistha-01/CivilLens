import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.join(__dirname, 'documents.json');

// Initialize DB file if it doesn't exist
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({}));
}

export function getAllDocuments() {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading documents:', error);
    return {};
  }
}

export function getDocument(id) {
  const documents = getAllDocuments();
  return documents[id] || null;
}

export function saveDocument(document) {
  try {
    const documents = getAllDocuments();
    documents[document.id] = document;
    fs.writeFileSync(DB_FILE, JSON.stringify(documents, null, 2));
    return document;
  } catch (error) {
    console.error('Error saving document:', error);
    throw error;
  }
}

export function deleteDocument(id) {
  try {
    const documents = getAllDocuments();
    if (documents[id]) {
      delete documents[id];
      fs.writeFileSync(DB_FILE, JSON.stringify(documents, null, 2));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error deleting document:', error);
    throw error;
  }
}

export function getDocumentsList() {
  const documents = getAllDocuments();
  return Object.values(documents).map(doc => ({
    id: doc.id,
    filename: doc.filename,
    status: doc.status,
    uploadedAt: doc.uploadedAt,
    textLength: doc.textLength,
    hasAnalysis: !!doc.analysis
  }));
}
