# Deployment Guide

This guide will help you deploy the Feedback Management Dashboard to production.

## Prerequisites

- GitHub account
- Vercel/Netlify account (for frontend)
- Render/Railway/Cyclic account (for backend)

## Step 1: Push to GitHub

1. Initialize git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Feedback Management Dashboard"
```

2. Create a new repository on GitHub and push:
```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

## Step 2: Deploy Backend

### Option A: Render.com

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: feedback-backend
   - **Environment**: Node
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Root Directory**: `backend`
5. Add Environment Variables:
   - `PORT`: 5000 (or leave default)
   - `NODE_ENV`: production
6. Click "Create Web Service"
7. Copy the service URL (e.g., `https://feedback-backend.onrender.com`)

### Option B: Railway

1. Go to [Railway Dashboard](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add service → Select backend folder
5. Railway will auto-detect Node.js
6. Set start command: `npm start`
7. Deploy and copy the service URL

### Option C: Cyclic

1. Go to [Cyclic Dashboard](https://app.cyclic.sh)
2. Click "Deploy Now"
3. Connect GitHub repository
4. Set root directory: `backend`
5. Deploy and copy the service URL

## Step 3: Deploy Frontend

### Option A: Vercel

1. Go to [Vercel Dashboard](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add Environment Variable:
   - `VITE_API_URL`: Your deployed backend URL (e.g., `https://feedback-backend.onrender.com`)
6. Click "Deploy"
7. Copy the deployment URL

### Option B: Netlify

1. Go to [Netlify Dashboard](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub repository
4. Configure:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Add Environment Variable:
   - `VITE_API_URL`: Your deployed backend URL
6. Click "Deploy site"
7. Copy the deployment URL

## Step 4: Update Frontend Environment Variable

After deploying the backend, update the frontend's `VITE_API_URL` environment variable in your hosting platform to point to the deployed backend URL.

## Step 5: Test Deployment

1. Visit your frontend URL
2. Submit a test feedback
3. Verify it appears in the table
4. Check analytics cards update correctly

## Troubleshooting

### Backend Issues

- **Database not persisting**: Some platforms may reset the filesystem. Consider using a hosted database (MongoDB Atlas, Render PostgreSQL) for production.
- **CORS errors**: Ensure your backend allows requests from your frontend domain.

### Frontend Issues

- **API calls failing**: Verify `VITE_API_URL` is set correctly in your hosting platform's environment variables.
- **Build errors**: Check that all dependencies are in `package.json`.

## Database Considerations

For production, consider migrating from SQLite to:
- **MongoDB Atlas** (free tier available)
- **Render PostgreSQL** (free tier available)
- **Railway PostgreSQL** (free tier available)

Update the backend code to use the appropriate database driver if needed.

