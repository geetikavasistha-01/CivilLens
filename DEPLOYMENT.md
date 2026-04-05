# Frontend-Backend Deployment Guide: Fixing "Unexpected token '<'" Error

## The Problem Explained

When your frontend is deployed on **Netlify** and your backend is **not deployed** (or unreachable), you get this error:

```
Upload failed: Unexpected token '<', '<html>...' is not valid JSON
```

**What this means:**
- Your frontend makes an API call to `/api/upload` or similar
- The backend isn't running or isn't configured
- Netlify returns an HTML 404 page instead of JSON
- Your frontend tries to parse the HTML as JSON → **Error**

## Root Causes

1. **Backend not deployed** - Only frontend is on Netlify
2. **Wrong API URL** - Frontend still points to `localhost:8000`
3. **CORS not enabled** - Backend blocks requests from Netlify domain
4. **Missing proxy config** - Netlify doesn't forward API requests to backend

---

## Solution 1: Deploy Backend Separately (Recommended)

### Step 1: Deploy Backend to Render/Railway/Fly.io

#### Option A: Deploy to Render (Free)

1. Go to [render.com](https://render.com) and sign up
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repo
4. Configure:
   - **Name:** `civillens-backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start` or `node server/index.js`
   - **Plan:** Free
5. Add environment variables:
   - `GROQ_API_KEY=your_key_here`
   - `NODE_ENV=production`
6. Click **Create Web Service**
7. Wait for deployment (5-10 minutes)
8. Copy the URL: `https://civillens-backend.onrender.com`

#### Option B: Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your repo
4. Add environment variables in Settings
5. Deploy

### Step 2: Update Frontend API URL

In your frontend code, change from:

```javascript
// OLD - Local development
const API_URL = 'http://localhost:8000';
// or
const API_URL = '/api';  // This only works with proxy!
```

To:

```javascript
// NEW - Production
const API_URL = 'https://civillens-backend.onrender.com';
```

Create an environment-specific config:

**File: `src/config/api.js`**
```javascript
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const API_ENDPOINTS = {
  upload: `${API_BASE}/api/documents/upload`,
  documents: `${API_BASE}/api/documents`,
  query: `${API_BASE}/api/query`,
};
```

**File: `.env` (local)**
```
VITE_API_URL=http://localhost:8000
```

**File: `.env.production`**
```
VITE_API_URL=https://civillens-backend.onrender.com
```

### Step 3: Update All API Calls

Find all fetch/axios calls and use the config:

```javascript
import { API_ENDPOINTS } from '../config/api.js';

// OLD
const response = await fetch('/api/documents/upload', {...});

// NEW
const response = await fetch(API_ENDPOINTS.upload, {...});
```

### Step 4: Enable CORS in Backend

**File: `server/index.js`**
```javascript
const cors = require('cors');

// Allow requests from your Netlify domain
const allowedOrigins = [
  'http://localhost:5173',                    // Local dev
  'http://localhost:3000',
  'https://your-site.netlify.app',            // Netlify
  'https://civillens-dashboard.netlify.app',  // Your actual domain
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log('CORS blocked:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));
```

Install CORS package:
```bash
npm install cors
```

---

## Solution 2: Netlify Proxy (Alternative)

If you want to use `/api` paths on Netlify, configure a proxy:

**File: `netlify.toml`**
```toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/api/*"
  to = "https://civillens-backend.onrender.com/api/:splat"
  status = 200
  force = true

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

With this config:
- Your frontend calls `/api/upload`
- Netlify proxies it to `https://civillens-backend.onrender.com/api/upload`
- CORS is handled by the proxy

**Important:** The `status = 200` means it's a rewrite, not a redirect (browser won't see the backend URL).

---

## Solution 3: Full-Stack on Render (Simplest)

Deploy everything on Render instead of Netlify:

1. **Build your frontend:**
   ```bash
   npm run build
   ```

2. **Copy dist to backend:**
   ```bash
   cp -r dist server/public
   ```

3. **Serve static files from Express:**
   ```javascript
   // server/index.js
   app.use(express.static('public'));
   
   // API routes
   app.use('/api', require('./routes'));
   
   // Fallback for SPA
   app.get('*', (req, res) => {
     res.sendFile(path.join(__dirname, 'public', 'index.html'));
   });
   ```

4. **Deploy single service to Render**

Now everything runs on one URL: `https://your-app.onrender.com`

---

## Complete Checklist

### 1. Backend Deployment
- [ ] Deploy backend to Render/Railway/Fly.io
- [ ] Set environment variables (API keys, etc.)
- [ ] Note the deployed URL (e.g., `https://api.example.com`)
- [ ] Test backend is running: Visit `https://api.example.com/api/documents` in browser

### 2. Frontend Configuration
- [ ] Create `src/config/api.js` with API endpoints
- [ ] Update `.env.production` with backend URL
- [ ] Replace all hardcoded `/api` paths with config imports
- [ ] Replace `localhost:8000` with env variable

### 3. CORS Configuration
- [ ] Install `cors` package in backend
- [ ] Add CORS middleware with Netlify domain in allowed origins
- [ ] Test CORS is working:
  ```bash
  curl -H "Origin: https://your-site.netlify.app" \
       -H "Access-Control-Request-Method: POST" \
       -H "Access-Control-Request-Headers: Content-Type" \
       -X OPTIONS \
       https://your-backend.com/api/documents/upload
  ```

### 4. Frontend Deployment
- [ ] Build frontend: `npm run build`
- [ ] Deploy to Netlify
- [ ] Set environment variables in Netlify dashboard (if needed)
- [ ] Verify build succeeded

### 5. Testing
- [ ] Open browser dev tools → Network tab
- [ ] Try to upload a document
- [ ] Check the request URL is correct (not localhost)
- [ ] Check response status is 200 (not 404)
- [ ] Check CORS headers in response
- [ ] Verify response is JSON (not HTML)

### 6. Debugging Commands
```bash
# Test backend is reachable
curl https://your-backend.com/api/documents

# Test with CORS header
curl -H "Origin: https://your-site.netlify.app" \
     https://your-backend.com/api/documents

# Check what Netlify returns
curl https://your-site.netlify.app/api/documents
```

---

## Example Code Updates

### Frontend API Service

**File: `src/services/api.js`**
```javascript
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const uploadDocument = async (files) => {
  const formData = new FormData();
  if (Array.isArray(files)) {
    files.forEach(file => formData.append('files', file));
  } else {
    formData.append('files', files);
  }
  
  const response = await fetch(`${API_BASE}/api/documents/upload`, {
    method: 'POST',
    body: formData,
    // Don't set Content-Type - browser sets it with boundary for FormData
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }
  
  return response.json();
};

export const fetchDocuments = async () => {
  const response = await fetch(`${API_BASE}/api/documents`);
  if (!response.ok) throw new Error('Failed to fetch');
  return response.json();
};
```

### Backend with CORS

**File: `server/index.js`**
```javascript
const express = require('express');
const cors = require('cors');
const app = express();

// CORS configuration
const corsOptions = {
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://civillens-dashboard.netlify.app',  // Your actual Netlify URL
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Parse JSON
app.use(express.json());

// Routes
app.use('/api/documents', require('./routes/documents'));
app.use('/api/query', require('./routes/query'));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

## Quick Fix for Immediate Testing

If you need a quick fix while setting up the backend:

**Option 1: Mock the upload in frontend**
```javascript
// Temporary mock for testing UI
export const uploadDocument = async (files) => {
  // Simulate API delay
  await new Promise(r => setTimeout(r, 1500));
  
  // Return mock data
  return {
    documents: [{
      id: 'mock-1',
      filename: files[0]?.name || 'test.pdf',
      status: 'COMPLETED',
      uploadedAt: new Date().toISOString(),
      analysis: {
        summary: 'Mock summary for testing',
        entities: [],
        keyPoints: ['Mock point 1', 'Mock point 2'],
        chartData: {
          budgetAllocation: [
            { category: 'Healthcare', amount: 500000 },
            { category: 'Education', amount: 300000 }
          ]
        }
      }
    }]
  };
};
```

**Option 2: Show placeholder message**
```javascript
const handleUpload = async (files) => {
  alert('Upload feature requires backend deployment. See DEPLOYMENT.md for instructions.');
  return;
};
```

---

## Summary

The error happens because:
1. Frontend calls `/api/upload` → Netlify serves HTML 404 page
2. Frontend expects JSON → Parsing HTML fails

**Fix steps:**
1. Deploy backend to Render/Railway (get a URL like `https://api.example.com`)
2. Update frontend API calls to use full backend URL
3. Enable CORS in backend with Netlify domain allowed
4. (Optional) Set up Netlify proxy with `netlify.toml`
5. Rebuild and redeploy frontend

**Most important:** Your frontend and backend must be separate deployments with the frontend using the full backend URL, not `/api`.
