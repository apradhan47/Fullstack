# Student Feedback Management System (MERN · Modern UI)

This is a mini-project for a **Web Full Stack Developer** internship review.

## Tech Stack

- **Frontend:** React + Vite + Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)

## How to Run

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # then edit .env and set MONGO_URI
npm run dev
```

Backend runs at: `http://localhost:5000`

### 2. Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

### API Endpoints

- `POST /api/feedback` – create feedback
- `GET /api/feedback` – list all feedback
- `GET /api/feedback/stats` – analytics for dashboard
