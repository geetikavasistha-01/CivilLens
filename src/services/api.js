const API_BASE = import.meta.env.VITE_API_URL || '/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('civillens_token');
  const headers = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response) => {
  const text = await response.text();
  
  // Handle 401/403 errors globally
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem('civillens_token');
    window.location.href = '/login';
    throw new Error('Unauthorized');
  }
  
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
    method: 'POST',
    body: formData,
    headers: getAuthHeaders()
  }));
};

export const fetchDocuments = async () =>
  handleResponse(await fetch(`${API_BASE}/documents/`, {
    headers: getAuthHeaders()
  }));

export const fetchDocument = async (id) =>
  handleResponse(await fetch(`${API_BASE}/documents/${id}`, {
    headers: getAuthHeaders()
  }));

export const askQuestion = async (documentId, question) =>
  handleResponse(await fetch(`${API_BASE}/query/ask`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    },
    body: JSON.stringify({ documentId, question }),
  }));

export const deleteDocument = async (id) =>
  handleResponse(await fetch(`${API_BASE}/documents/${id}`, { 
    method: 'DELETE',
    headers: getAuthHeaders()
  }));