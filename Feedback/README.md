# Feedback Management Dashboard

A full-stack feedback management system built with React (frontend) and Express.js (backend) with SQLite database.

## Features

- ✅ Submit feedback with name, email, message, and rating (1-5)
- ✅ View all feedbacks in a responsive table
- ✅ Analytics dashboard showing:
  - Total feedbacks count
  - Average rating
  - Positive feedbacks (rating ≥ 4)
  - Negative feedbacks (rating < 3)
- ✅ Form validation
- ✅ Modern, responsive UI

## Project Structure

```
Feedback/
├── backend/
│   ├── server.js          # Express.js API server
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── README.md
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
VITE_API_URL=http://localhost:5000
```

4. Start development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

- `POST /api/feedback` - Submit new feedback
  - Body: `{ name, email, message, rating }`
- `GET /api/feedback` - Get all feedbacks
- `GET /api/stats` - Get analytics statistics
- `GET /api/health` - Health check

## Database Schema

The SQLite database automatically creates a `feedbacks` table with:
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT)
- `email` (TEXT)
- `message` (TEXT)
- `rating` (INTEGER, 1-5)
- `createdAt` (DATETIME)

## Deployment

### Backend Deployment (Render/Railway/Cyclic)

1. Push code to GitHub
2. Connect repository to your hosting platform
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Set environment variable: `PORT` (usually auto-set by platform)

### Frontend Deployment (Vercel/Netlify)

1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variable: `VITE_API_URL` pointing to your deployed backend URL

## Technologies Used

- **Frontend**: React, Vite, CSS3
- **Backend**: Node.js, Express.js
- **Database**: SQLite
- **Deployment**: Vercel/Netlify (frontend), Render/Railway/Cyclic (backend)

## License

ISC

