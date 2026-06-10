// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import our new Blueprint
const Part = require('./models/Part'); 

const app = express();

// Middleware
app.use(cors()); 
app.use(express.json()); 

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Successfully connected to MongoDB Atlas!'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// --- API ROUTES ---

// 1. SAVE OR UPDATE A MACHINE PART
app.post('/api/parts', async (req, res) => {
  try {
    const partData = req.body;
    
    // This searches for the QR ID. If it exists, it updates it. If not, it creates a new one!
    const savedPart = await Part.findOneAndUpdate(
      { id: partData.id }, 
      partData, 
      { new: true, upsert: true } 
    );
    
    console.log(`📦 Saved Part: ${savedPart.id} to Project ${savedPart.proNumber}`);
    res.status(200).json({ message: "Successfully saved to cloud!", part: savedPart });
  } catch (error) {
    console.error("Error saving part:", error);
    res.status(500).json({ error: "Failed to save part to database" });
  }
});

// 2. GET ALL INVENTORY FOR THE DASHBOARD
app.get('/api/parts', async (req, res) => {
  try {
    const allParts = await Part.find().sort({ createdAt: -1 });
    res.status(200).json(allParts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch inventory" });
  }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});