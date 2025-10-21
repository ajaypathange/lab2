const express = require('express');
const Attempt = require('../models/Attempt');
const router = express.Router();

// GET /api/stats?userId=...
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    const match = userId ? { userId } : {};
    const attempts = await Attempt.find(match).sort({ timestamp: 1 }).lean();
    if (!attempts.length) return res.json({ accuracy: 0, avgTimeMs: 0, total: 0, histogram: [], timeseries: [] });

    const total = attempts.length;
    const correct = attempts.filter(a => a.correct).length;
    const accuracy = Number(((correct / total) * 100).toFixed(2));
    const avgTimeMs = Math.round(attempts.reduce((s,a)=> s + (a.timeTakenMs || 0), 0) / total);

    // histogram by difficulty
    const diffs = ['easy','medium','hard'];
    const histogram = diffs.map(d => ({ difficulty: d, count: attempts.filter(a => a.difficulty === d).length }));

    const timeseries = attempts.map(a => ({ t: a.timestamp, correct: a.correct ? 1 : 0 }));

    res.json({ accuracy, avgTimeMs, total, histogram, timeseries });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;


