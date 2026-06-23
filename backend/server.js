const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authMiddleware = require('./middleware/authMiddleware'); 

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Test route
app.get('/', (req, res) => {
  res.send("Health Hub API running...");
});

// ✅ Auth routes
app.use('/api/auth', require('./routes/authRoutes'));

// ✅ Protected health route
app.get('/api/health', authMiddleware, (req, res) => {
  res.json({
    message: "Welcome to Health Hub, authorized user!",
    user: req.user
  });
});

// ✅ Health record routes
const recordRoutes = require('./routes/recordRoutes');
app.use('/api/records', recordRoutes);

// ✅ Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`✅ MongoDB connected`);
});
    