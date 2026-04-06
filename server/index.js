import { config } from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';

// Load .env from server directory
const __dirname = path.dirname(fileURLToPath(import.meta.url));
config({ path: path.join(__dirname, '.env') });

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import documentsRouter from './routes/documents.js';
import queryRouter from './routes/query.js';

const app = express();
const DEFAULT_PORT = process.env.PORT || 5000;

// 1. CORS configuration - MUST be before other middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// 2. Helmet with CSP configuration
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      connectSrc: ["'self'", "http://localhost:5000", "http://localhost:5173"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "blob:"],
    },
  },
}));

// 3. Handle OPTIONS preflight explicitly
app.options('*', cors());

// 4. Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 5. Route mounts with /api prefix
app.use('/api/documents', documentsRouter);
app.use('/api/query', queryRouter);

// 6. Base /api health check route
app.get('/api', (req, res) => {
  res.json({ status: 'ok', message: 'CivilLens API is running' });
});

// 7. Root route
app.get('/', (req, res) => {
  res.json({
    status: 'CivilLens API running',
    groq_key_set: !!process.env.GROQ_API_KEY,
    port: process.env.PORT || DEFAULT_PORT
  });
});

// 8. 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

// 9. Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Graceful port handling - try default port, then find available port
const startServer = (port) => {
  return new Promise((resolve, reject) => {
    const server = app.listen(port, () => {
      console.log(`✅ CivilLens server running at http://localhost:${port}`);
      console.log(`📚 API available at http://localhost:${port}/api`);
      resolve(server);
    });
    
    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.log(`⚠️  Port ${port} is in use, trying next port...`);
        startServer(port + 1).then(resolve).catch(reject);
      } else {
        reject(err);
      }
    });
    
    // Add signal handlers for clean shutdown
    process.on('SIGTERM', () => {
      console.log('\n🛑 SIGTERM received, shutting down gracefully...');
      server.close(() => {
        console.log('✅ Server shut down gracefully');
        process.exit(0);
      });
    });
    
    process.on('SIGINT', () => {
      console.log('\n🛑 SIGINT received, shutting down gracefully...');
      server.close(() => {
        console.log('✅ Server shut down gracefully');
        process.exit(0);
      });
    });
  });
};

// Start the server
startServer(DEFAULT_PORT).catch(err => {
  console.error('❌ Failed to start server:', err);
  process.exit(1);
});
