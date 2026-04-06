import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VECTOR_STORE_PATH = path.join(__dirname, '../db/vectorStore.json');

// Initialize vector store file
const initVectorStore = () => {
  if (!fs.existsSync(VECTOR_STORE_PATH)) {
    fs.writeFileSync(VECTOR_STORE_PATH, JSON.stringify({ documents: {}, chunks: [] }, null, 2));
  }
};

const loadVectorStore = () => {
  initVectorStore();
  try {
    const data = fs.readFileSync(VECTOR_STORE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading vector store:', error);
    return { documents: {}, chunks: [] };
  }
};

const saveVectorStore = (data) => {
  try {
    fs.writeFileSync(VECTOR_STORE_PATH, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error saving vector store:', error);
  }
};

// Simple text chunking function
export const chunkText = (text, chunkSize = 500, overlap = 100) => {
  const chunks = [];
  const words = text.split(/\s+/);
  
  for (let i = 0; i < words.length; i += chunkSize - overlap) {
    const chunk = words.slice(i, i + chunkSize).join(' ');
    if (chunk.trim()) {
      chunks.push(chunk.trim());
    }
  }
  
  return chunks;
};

// Simple TF-IDF like term frequency for similarity
export const getTermFrequency = (text) => {
  const words = text.toLowerCase().split(/\s+/);
  const termFreq = {};
  words.forEach(word => {
    if (word.length > 2) { // Ignore very short words
      termFreq[word] = (termFreq[word] || 0) + 1;
    }
  });
  return termFreq;
};

// Calculate cosine similarity between two term frequency vectors
export const calculateCosineSimilarity = (tf1, tf2) => {
  const allTerms = new Set([...Object.keys(tf1), ...Object.keys(tf2)]);
  
  let dotProduct = 0;
  let norm1 = 0;
  let norm2 = 0;
  
  allTerms.forEach(term => {
    const v1 = tf1[term] || 0;
    const v2 = tf2[term] || 0;
    dotProduct += v1 * v2;
    norm1 += v1 * v1;
    norm2 += v2 * v2;
  });
  
  if (norm1 === 0 || norm2 === 0) return 0;
  return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
};

// Store document chunks in vector store
export const storeDocumentChunks = async (documentId, text, metadata = {}) => {
  const vectorStore = loadVectorStore();
  
  // Ensure vectorStore has the expected structure
  if (!vectorStore || typeof vectorStore !== 'object') {
    console.error('Invalid vector store structure:', vectorStore);
    throw new Error('Invalid vector store structure');
  }
  
  if (!vectorStore.documents) {
    vectorStore.documents = {};
  }
  
  if (!vectorStore.chunks) {
    vectorStore.chunks = [];
  }
  
  // Chunk the text
  const chunks = chunkText(text);
  
  // Store document metadata
  vectorStore.documents[documentId] = {
    id: documentId,
    chunkCount: chunks.length,
    ...metadata
  };
  
  // Store chunks with term frequency for similarity search
  chunks.forEach((chunk, index) => {
    const chunkId = `${documentId}_chunk_${index}`;
    const termFreq = getTermFrequency(chunk);
    
    vectorStore.chunks.push({
      id: chunkId,
      documentId,
      chunkIndex: index,
      text: chunk,
      termFreq,
      metadata: { ...metadata, chunkIndex: index }
    });
  });
  
  saveVectorStore(vectorStore);
  
  return {
    documentId,
    chunkCount: chunks.length,
    stored: true
  };
};

// Query for relevant chunks using semantic similarity
export const queryDocumentChunks = async (documentId, query, nResults = 5) => {
  const vectorStore = loadVectorStore();
  
  // Get all chunks for the document
  const documentChunks = vectorStore.chunks.filter(
    chunk => chunk.documentId === documentId
  );
  
  if (documentChunks.length === 0) {
    return {
      documentId,
      query,
      chunks: [],
      note: 'No chunks found for document'
    };
  }
  
  // Calculate similarity with query
  const queryTf = getTermFrequency(query);
  
  const scoredChunks = documentChunks.map(chunk => ({
    ...chunk,
    similarity: calculateCosineSimilarity(queryTf, chunk.termFreq)
  }));
  
  // Sort by similarity and return top results
  scoredChunks.sort((a, b) => b.similarity - a.similarity);
  const topChunks = scoredChunks.slice(0, nResults);
  
  return {
    documentId,
    query,
    chunks: topChunks.map(c => c.text),
    metadatas: topChunks.map(c => c.metadata),
    similarities: topChunks.map(c => c.similarity)
  };
};

// Delete document chunks from vector store
export const deleteDocumentChunks = async (documentId) => {
  const vectorStore = loadVectorStore();
  
  // Remove chunks for this document
  const initialChunkCount = vectorStore.chunks.length;
  vectorStore.chunks = vectorStore.chunks.filter(
    chunk => chunk.documentId !== documentId
  );
  
  // Remove document metadata
  delete vectorStore.documents[documentId];
  
  saveVectorStore(vectorStore);
  
  return {
    documentId,
    deleted: true,
    chunkCount: initialChunkCount - vectorStore.chunks.length
  };
};

// Get all chunks for a document
export const getDocumentChunks = async (documentId) => {
  const vectorStore = loadVectorStore();
  
  const documentChunks = vectorStore.chunks.filter(
    chunk => chunk.documentId === documentId
  );
  
  return {
    documentId,
    chunks: documentChunks.map(c => c.text),
    count: documentChunks.length
  };
};
