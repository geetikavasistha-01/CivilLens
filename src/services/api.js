const API_BASE = import.meta.env.VITE_API_URL || '/api';

const handleResponse = async (response) => {
  const text = await response.text();
  if (!response.ok) throw new Error(text || `HTTP ${response.status}`);
  return text ? JSON.parse(text) : {};
};

export const uploadDocument = async (files) => {
  const formData = new FormData();
  if (Array.isArray(files)) {
    files.forEach(file => formData.append('files', file));
  } else {
    formData.append('files', files);
  }
  return handleResponse(await fetch(`${API_BASE}/documents/upload`, {
    method: 'POST', body: formData
  }));
};

export const fetchDocuments = async () =>
  handleResponse(await fetch(`${API_BASE}/documents/`));

export const fetchDocument = async (id) =>
  handleResponse(await fetch(`${API_BASE}/documents/${id}`));

export const askQuestion = async (documentId, question) =>
  handleResponse(await fetch(`${API_BASE}/query/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ document_id: documentId, question }),
  }));

export const deleteDocument = async (id) =>
  handleResponse(await fetch(`${API_BASE}/documents/${id}`, { method: 'DELETE' }));