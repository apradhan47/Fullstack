const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const Feedback = require('./models/Feedback');
const User = require('./models/User');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('✅ Connected to MongoDB');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
  });

// Health check
app.get('/', (req, res) => {
  res.send('Student Feedback API is running');
});

/* ======================
   AUTH ROUTES
   ====================== */

// Register normal user
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      passwordHash,
      role: 'user',
    });

    const saved = await user.save();

    res.status(201).json({
      _id: saved._id,
      name: saved.name,
      email: saved.email,
      role: saved.role,
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login for both admin & user
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1) Check admin via .env
    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      return res.json({
        name: 'Admin',
        email: process.env.ADMIN_EMAIL,
        role: 'admin',
      });
    }

    // 2) Check normal user from DB
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/* ======================
   FEEDBACK ROUTES
   ====================== */

// Create feedback
app.post('/api/feedback', async (req, res) => {
  try {
    const { name, regNo, course, rating, comments } = req.body;

    if (!name || !regNo || !course || !rating) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const feedback = new Feedback({
      name,
      regNo,
      course,
      rating,
      comments,
    });

    const saved = await feedback.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error('Error creating feedback:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all feedback
app.get('/api/feedback', async (req, res) => {
  try {
    const feedbackList = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbackList);
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Stats for dashboard
app.get('/api/feedback/stats', async (req, res) => {
  try {
    const feedbackList = await Feedback.find();

    const total = feedbackList.length;
    let avgRating = 0;
    const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    if (total > 0) {
      let sum = 0;
      feedbackList.forEach((fb) => {
        const r = fb.rating || 0;
        sum += r;
        if (ratingCounts[r] !== undefined) ratingCounts[r] += 1;
      });
      avgRating = sum / total;
    }

    res.json({
      total,
      avgRating,
      ratingCounts,
    });
  } catch (error) {
    console.error('Error computing stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
