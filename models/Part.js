// models/Part.js
const mongoose = require('mongoose');

const partSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // The QR Code ID
  proNumber: { type: String, required: true },
  name: { type: String, default: 'Unnamed Part' },
  status: { type: String, default: 'Dismantled' },
  box: { type: String, default: 'Pending' },
  date: { type: String },
  
  // We use Mixed objects here to easily store all the extra details and photo links
  formData: { type: mongoose.Schema.Types.Mixed }, 
  photos: { type: mongoose.Schema.Types.Mixed },
  
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Part', partSchema);