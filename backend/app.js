const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
const apiRoutes = require('./routes');
app.use('/api', apiRoutes);

// Health
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
