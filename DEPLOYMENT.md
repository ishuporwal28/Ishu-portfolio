# 🚀 Deployment Guide - Ishu Portfolio

## Quick Deployment Steps

### 1. GitHub Setup
1. Create repository: `ishu-portfolio`
2. Upload all files from this project
3. Make repository public

### 2. Frontend Deployment (Vercel)
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Import `ishu-portfolio` repository
4. Framework preset: **Create React App**
5. Root directory: `frontend`
6. Build command: `npm run build`
7. Output directory: `build`
8. Deploy!

### 3. Backend Deployment (Render)
1. Go to [render.com](https://render.com)
2. Connect GitHub account
3. Select `ishu-portfolio` repository
4. Service type: **Web Service**
5. Environment: **Python 3**
6. Build command: `cd backend && pip install -r requirements.txt`
7. Start command: `cd backend && uvicorn server:app --host 0.0.0.0 --port $PORT`
8. Deploy!

### 4. Environment Variables
**For Backend (Render):**
- `MONGO_URL`: `mongodb+srv://ishupor:ishuporwal2025@cluster0.mongodb.net/ishu_portfolio?retryWrites=true&w=majority`
- `DB_NAME`: `ishu_portfolio`

**For Frontend (Vercel):**
- `REACT_APP_BACKEND_URL`: `https://your-backend-url.onrender.com`

## Expected URLs
- **Frontend**: `https://ishu-portfolio.vercel.app`
- **Backend**: `https://ishu-portfolio-api.onrender.com`

## Troubleshooting
- If build fails: Check node version (use 16+)
- If API fails: Verify environment variables
- If styling breaks: Check CSS imports

## Features Included
✅ Contact form with MongoDB backend
✅ WhatsApp integration 
✅ Professional photo display
✅ Mobile responsive design
✅ LinkedIn profile integration
✅ Modern animations and hover effects