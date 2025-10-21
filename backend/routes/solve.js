const express = require('express');
const Equation = require('../models/Equation');
const { solveLinear, solveQuadratic, solveSystem, checkAnswer } = require('../solver');
const router = express.Router();

// POST /api/solve { equationId, userAnswer, userSteps(optional) }
router.post('/', async (req, res) => {
  try {
    const { equationId, userAnswer } = req.body;
    if (!equationId) return res.status(400).json({ error: 'equationId required' });
    const eq = await Equation.findById(equationId).lean();
    if (!eq) return res.status(404).json({ error: 'Equation not found' });

    let result;
    if (eq.type === 'linear') result = solveLinear(eq.coefficients);
    else if (eq.type === 'quadratic') result = solveQuadratic(eq.coefficients);
    else if (eq.type === 'system') result = solveSystem(eq.coefficients);
    else return res.status(400).json({ error: 'Unsupported type' });

    const correct = checkAnswer(eq.type, result.solutions, userAnswer);
    const scoreDelta = correct ? 10 : -2;
    res.json({ correct, solutionSteps: result.steps, scoreDelta });
  } catch (err) {
    res.status(500).json({ error: 'Failed to solve' });
  }
});

module.exports = router;


