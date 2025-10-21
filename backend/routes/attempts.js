const express = require('express');
const Attempt = require('../models/Attempt');
const router = express.Router();

// POST /api/attempts
router.post('/', async (req, res) => {
  try {
    const payload = req.body;
    const attempt = await Attempt.create(payload);
    res.status(201).json({ id: attempt._id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save attempt' });
  }
});

module.exports = router;


