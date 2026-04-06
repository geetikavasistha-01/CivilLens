# CivilLens Local Development Guide

## Quick Start

### 1. Start Backend Server (Port 5000)
```bash
cd /Users/geetikavasistha/SEPM/server
npm install  # If not already installed
npm start
```
Backend will run on: http://localhost:5000

### 2. Start Frontend Server (Port 5173)
```bash
cd /Users/geetikavasistha/SEPM
npm install  # If not already installed
npm run dev
```
Frontend will run on: http://localhost:5173

### 3. Open in Browser
Navigate to: http://localhost:5173

---

## Why the Iframe/Unsafe URL Error Happens

The error: `"Unsafe attempt to load URL http://localhost:5173/dashboard from frame with URL chrome-error://chromewebdata/"`

**Root Causes:**

1. **Protocol Mismatch**: chrome-error:// vs http://
2. **Redirect after API failure**: Backend returns error → Frontend tries to redirect → Browser blocks
3. **Missing Vite Proxy**: Frontend can't reach backend → Fallback to error page
4. **Wrong API URL**: Using full backend URL instead of `/api` proxy path
5. **Server not running**: Backend down → Frontend shows error → Chrome error page

---

## Fixed Configuration

### vite.config.js (Frontend Proxy)
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/api'),
      },
    },
  },
})
```

### server/index.js (Backend Port)
```javascript
const PORT = process.env.PORT || 5000;
```

### src/services/api.js (API Calls)
```javascript
const API_BASE = '/api';  // Uses Vite proxy

export const uploadDocument = async (files) => {
  const formData = new FormData();
  files.forEach(file => formData.append('files', file));
  
  const response = await fetch(`${API_BASE}/documents/upload`, {
    method: 'POST',
    body: formData
  });
  
  if (!response.ok) throw new Error(await response.text());
  return response.json();
};
```

### .env (Frontend Environment)
```
VITE_API_URL=/api
```

### server/.env (Backend Environment)
```
GROQ_API_KEY=your_api_key_here
PORT=5000
```

---

## Debugging Steps

### 1. Check Backend is Running
```bash
curl http://localhost:5000/
# Should return: {"status":"CivilLens API running"}
```

### 2. Check Frontend is Running
```bash
curl http://localhost:5173/
# Should return HTML
```

### 3. Test API Proxy
```bash
curl http://localhost:5173/api/documents
# Should return documents list (proxied to backend)
```

### 4. Check Browser Console
- Open DevTools (F12)
- Look for CORS errors
- Check Network tab for failed requests

### 5. Check Server Logs
- Backend terminal for API errors
- Frontend terminal for build errors

---

## Common Issues & Fixes

### Issue: "Port already in use"
**Fix:**
```bash
kill $(lsof -t -i:5173) 2>/dev/null
kill $(lsof -t -i:5000) 2>/dev/null
```

### Issue: "Cannot GET /dashboard"
**Fix:** This is React Router issue. Vite config needs:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/api': 'http://localhost:5000' }
  }
})
```

### Issue: CORS errors
**Fix:** Backend already has `app.use(cors({ origin: '*' }))`

### Issue: API returns 404
**Fix:** Check backend routes are registered:
```javascript
app.use('/api/documents', documentsRouter);
app.use('/api/query', queryRouter);
```

---

## SPA Routing Fix

For React Router to work properly on refresh:

### Option 1: HashRouter (Easiest)
```javascript
import { HashRouter } from 'react-router-dom';

<HashRouter>
  <App />
</HashRouter>
```
URLs become: `http://localhost:5173/#/dashboard`

### Option 2: Catch-all Route (Backend)
```javascript
// server/index.js - Add at end
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});
```

### Option 3: Netlify _redirects
```
/* /index.html 200
```

---

## Environment Variable Setup

### Create .env files:

**/.env** (Frontend)
```
VITE_API_URL=/api
```

**/server/.env** (Backend)
```
GROQ_API_KEY=your_groq_api_key
PORT=5000
NODE_ENV=development
```

**/.env.example** (Template)
```
VITE_API_URL=/api
```

**/server/.env.example** (Template)
```
GROQ_API_KEY=your_api_key_here
PORT=5000
```

---

## Complete Startup Script

Create `start-dev.sh`:
```bash
#!/bin/bash

# Kill existing processes
pkill -f "node.*server" 2>/dev/null
pkill -f "vite" 2>/dev/null
sleep 2

# Start backend
cd server
npm start &
BACKEND_PID=$!
cd ..

# Wait for backend
sleep 3

# Start frontend
npm run dev &
FRONTEND_PID=$!

echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Open: http://localhost:5173"

# Trap Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT

wait
```

Make executable:
```bash
chmod +x start-dev.sh
./start-dev.sh
```

---

## Quick Commands

```bash
# Install dependencies
npm install
cd server && npm install

# Start both servers (manual)
cd server && npm start  # Terminal 1
cd /Users/geetikavasistha/SEPM && npm run dev  # Terminal 2

# Or use concurrently
npx concurrently "cd server && npm start" "npm run dev"
```

---

## Verify Setup

1. ✅ Backend: http://localhost:5000 → API status
2. ✅ Frontend: http://localhost:5173 → App loads
3. ✅ Proxy: http://localhost:5173/api/documents → Documents list
4. ✅ Upload: Can upload PDF
5. ✅ Query: Can ask questions

---

## Need Help?

Check logs:
- Backend: Terminal running `npm start`
- Frontend: Terminal running `npm run dev`
- Browser: DevTools Console & Network tabs
