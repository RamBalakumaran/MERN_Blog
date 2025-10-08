const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// --- CORE MIDDLEWARE ---
app.use(cors());
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true, limit: '100mb' }));

// --- DATABASE CONNECTION ---
const uri = process.env.MONGO_URI;
mongoose.connect(uri)
  .then(() => console.log("MongoDB database connection established successfully"))
  .catch(err => console.error("MongoDB connection error:", err));

// --- API ROUTES ---
const authRouter = require('./routes/auth');
const postsRouter = require('./routes/posts');

app.use('/api/auth', authRouter);
app.use('/api/posts', postsRouter);

// --- GLOBAL ERROR HANDLER ---
app.use((err, req, res, next) => {
  console.error("--- UNHANDLED ERROR ---");
  console.error(err.stack);
  
  if (err instanceof require('multer').MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({ message: 'File is too large! Check multer limit.' });
    }
  }
  
  res.status(500).json({ message: 'An internal server error occurred', error: err.message });
});

// --- START THE SERVER ---
app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});