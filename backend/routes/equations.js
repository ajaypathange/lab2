const express = require('express');
const Equation = require('../models/Equation');
const router = express.Router();

// GET /api/equations?level=easy|medium|hard
router.get('/', async (req, res) => {
  try {
    const { level } = req.query;
    const filter = level ? { difficulty: level } : {};
    const equations = await Equation.find(filter).limit(50).lean();
    if (!equations.length) return res.json([]);
    const eq = equations[Math.floor(Math.random() * equations.length)];
    res.json({ id: eq._id, type: eq.type, coefficients: eq.coefficients, canonical: eq.canonical, difficulty: eq.difficulty });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch equations' });
  }
});

module.exports = router;


