const mongoose = require('mongoose');

const AttemptSchema = new mongoose.Schema(
  {
    userId: { type: String },
    equationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Equation', required: true },
    userAnswer: { type: mongoose.Schema.Types.Mixed, required: true },
    correct: { type: Boolean, required: true },
    timeTakenMs: { type: Number, default: 0 },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
    steps: [{ type: String }],
    scoreDelta: { type: Number, default: 0 },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Attempt', AttemptSchema);


