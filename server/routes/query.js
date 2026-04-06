import { Router } from 'express';
import { getDocument } from '../db/documentsDb.js';
import { answerQuestion } from '../services/groqService.js';
import { queryDocumentChunks } from '../services/chromaService.js';

const router = Router();

router.post('/ask', async (req, res) => {
  try {
    console.log('Query request body:', req.body);
    console.log('Query request headers:', req.headers);
    
    // Handle both field naming conventions
    const { documentId, document_id, question } = req.body;
    const finalDocumentId = documentId || document_id;
    
    console.log('Extracted fields:', { documentId, document_id, question, finalDocumentId });
    
    if (!finalDocumentId || !question) {
      return res.status(400).json({ 
        success: false,
        error: 'documentId and question required',
        received: { documentId, document_id, question },
        finalDocumentId
      });
    }
    
    const document = getDocument(finalDocumentId);
    if (!document) {
      return res.status(404).json({ 
        success: false,
        error: 'Document not found',
        documentId: finalDocumentId
      });
    }
    
    // Use vector store to find relevant chunks
    console.log(`[QUERY] Searching for relevant chunks using semantic search...`);
    const chunksResult = await queryDocumentChunks(finalDocumentId, question, 5);
    
    // Combine relevant chunks for context
    let contextText = '';
    if (chunksResult.chunks && chunksResult.chunks.length > 0) {
      contextText = chunksResult.chunks.join('\n\n');
      console.log(`[QUERY] Found ${chunksResult.chunks.length} relevant chunks`);
    } else {
      // Fallback to text snippet if no chunks found
      contextText = document.textSnippet || '';
      console.log(`[QUERY] No chunks found, using text snippet`);
    }
    
    const answer = await answerQuestion(contextText, question);
    
    res.json({
      success: true,
      answer,
      documentId: finalDocumentId,
      metadata: {
        documentName: document.filename,
        textLength: contextText.length,
        chunksUsed: chunksResult.chunks?.length || 0,
        similarities: chunksResult.similarities || []
      }
    });
  } catch (err) {
    console.error('Query error:', err);
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
});

router.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    services: {
      groq: { status: 'available' },
      vectorStore: { status: 'available' }
    },
    timestamp: new Date().toISOString()
  });
});

export default router;
