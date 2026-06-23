const mongoose = require('mongoose');

// ✅ Define the schema for health records
const recordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // links each record to a user
    required: true
  },
  patientName: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true
  },
  condition: {
    type: String,
    required: true,
    trim: true
  },
  bloodPressure: {
    type: String,
    default: ''
  },
  weight: {
    type: Number,
    default: 0
  },
  notes: {
    type: String,
    default: ''
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// ✅ Create the model
const Record = mongoose.model('Record', recordSchema);

module.exports = Record;
