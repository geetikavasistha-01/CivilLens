import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import documentsRouter from './routes/documents.js';
import queryRouter from './routes/query.js';

const app = express();
const PORT = 8000;

app.use(cors({ origin: '*' }));
app.use(express.json());

app.use('/api/documents', documentsRouter);
app.use('/api/query', queryRouter);

app.get('/', (req, res) => {
  res.json({
    status: 'CivilLens API running',
    groq_key_set: !!process.env.GROQ_API_KEY
  });
});

app.listen(PORT, () => {
  console.log(`✅ CivilLens server running at http://localhost:${PORT}`);
});
