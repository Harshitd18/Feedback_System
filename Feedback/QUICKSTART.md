# Quick Start Guide

Get the Feedback Management Dashboard running locally in minutes!

## Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)

## Quick Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup (in a new terminal)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

### 3. Open in Browser

Visit `http://localhost:3000` to see the dashboard!

## Testing the Application

1. **Submit Feedback**: Fill out the form with:
   - Name: "John Doe"
   - Email: "john@example.com"
   - Message: "Great product!"
   - Rating: 5 stars

2. **View Feedback**: Check the table to see your submitted feedback

3. **Check Analytics**: The analytics cards will update automatically showing:
   - Total feedbacks
   - Average rating
   - Positive vs Negative counts

## API Testing

You can also test the API directly using curl:

```bash
# Get all feedbacks
curl http://localhost:5000/api/feedback

# Submit feedback
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test feedback",
    "rating": 4
  }'

# Get statistics
curl http://localhost:5000/api/stats

# Health check
curl http://localhost:5000/api/health
```

## Troubleshooting

### Backend won't start
- Make sure port 5000 is not in use
- Check that all dependencies are installed: `npm install`

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check browser console for CORS errors
- Ensure `VITE_API_URL` in `.env` points to `http://localhost:5000`

### Database issues
- The SQLite database (`feedback.db`) is created automatically
- If you need to reset, delete `backend/feedback.db` and restart the server

## Next Steps

- See [README.md](README.md) for full documentation
- See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment instructions

