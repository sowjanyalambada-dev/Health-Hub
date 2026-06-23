const express = require('express');
const router = express.Router();
const Record = require('../models/Record');
const authMiddleware = require('../middleware/authMiddleware');

// ✅ Create a new health record (attach logged-in user)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const record = new Record({
      ...req.body,
      userId: req.user.id   // automatically attach user ID
    });
    await record.save();
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Get all records for the logged-in user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const records = await Record.find({ userId: req.user.id });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get a single record by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const record = await Record.findOne({ _id: req.params.id, userId: req.user.id });
    if (!record) return res.status(404).json({ error: 'Record not found' });
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update a record by ID
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const record = await Record.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (!record) return res.status(404).json({ error: 'Record not found' });
    res.json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Delete a record by ID
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const record = await Record.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!record) return res.status(404).json({ error: 'Record not found' });
    res.json({ message: 'Record deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
