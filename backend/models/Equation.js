const mongoose = require('mongoose');

const EquationSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['linear', 'quadratic', 'system'], required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
    coefficients: { type: Object, required: true },
    canonical: { type: String, required: true },
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Equation', EquationSchema);


