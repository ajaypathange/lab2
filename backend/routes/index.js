const express = require('express');
const router = express.Router();

const equationsRouter = require('./equations');
const solveRouter = require('./solve');
const attemptsRouter = require('./attempts');
const statsRouter = require('./stats');

router.use('/equations', equationsRouter);
router.use('/solve', solveRouter);
router.use('/attempts', attemptsRouter);
router.use('/stats', statsRouter);

module.exports = router;


