require('dotenv').config();
const mongoose = require('mongoose');
const Equation = require('./models/Equation');

async function run() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/equation_explorer_pro';
  
  try {
    await mongoose.connect(mongoUri, { 
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    console.log(`✅ Connected to MongoDB: ${mongoUri.includes('mongodb.net') ? 'Atlas' : 'Local'}`);

    // Clear existing equations
    await Equation.deleteMany({});
    console.log('🗑️  Cleared existing equations');

    const samples = [
      // Linear: ax + b = c
      { type: 'linear', difficulty: 'easy', coefficients: { a: 2, b: 4, c: 10 }, canonical: '2x + 4 = 10', description: 'Solve for x' },
      { type: 'linear', difficulty: 'easy', coefficients: { a: 3, b: -2, c: 7 }, canonical: '3x - 2 = 7', description: 'Simple linear equation' },
      { type: 'linear', difficulty: 'medium', coefficients: { a: -3, b: 5, c: 20 }, canonical: '-3x + 5 = 20', description: 'Negative coefficient' },
      { type: 'linear', difficulty: 'medium', coefficients: { a: 4, b: -8, c: 12 }, canonical: '4x - 8 = 12', description: 'Medium difficulty' },
      { type: 'linear', difficulty: 'hard', coefficients: { a: 7, b: -9, c: 5 }, canonical: '7x - 9 = 5', description: 'Complex linear equation' },
      { type: 'linear', difficulty: 'hard', coefficients: { a: -5, b: 12, c: -3 }, canonical: '-5x + 12 = -3', description: 'Advanced linear' },

      // Quadratic: ax^2 + bx + c = 0
      { type: 'quadratic', difficulty: 'easy', coefficients: { a: 1, b: 5, c: 6 }, canonical: 'x^2 + 5x + 6 = 0', description: 'Simple quadratic' },
      { type: 'quadratic', difficulty: 'easy', coefficients: { a: 1, b: -3, c: 2 }, canonical: 'x^2 - 3x + 2 = 0', description: 'Easy quadratic' },
      { type: 'quadratic', difficulty: 'medium', coefficients: { a: 1, b: -2, c: -3 }, canonical: 'x^2 - 2x - 3 = 0', description: 'Medium quadratic' },
      { type: 'quadratic', difficulty: 'medium', coefficients: { a: 2, b: -7, c: 3 }, canonical: '2x^2 - 7x + 3 = 0', description: 'Medium difficulty' },
      { type: 'quadratic', difficulty: 'hard', coefficients: { a: 2, b: 1, c: -3 }, canonical: '2x^2 + x - 3 = 0', description: 'Complex quadratic' },
      { type: 'quadratic', difficulty: 'hard', coefficients: { a: 3, b: -4, c: -1 }, canonical: '3x^2 - 4x - 1 = 0', description: 'Advanced quadratic' },

      // System: a1x + b1y = c1; a2x + b2y = c2
      { type: 'system', difficulty: 'easy', coefficients: { a1: 1, b1: 1, c1: 5, a2: 2, b2: -1, c2: 1 }, canonical: 'x + y = 5; 2x - y = 1', description: 'Simple system' },
      { type: 'system', difficulty: 'easy', coefficients: { a1: 2, b1: 3, c1: 7, a2: 1, b2: -1, c2: 0 }, canonical: '2x + 3y = 7; x - y = 0', description: 'Easy system' },
      { type: 'system', difficulty: 'medium', coefficients: { a1: 3, b1: 2, c1: 12, a2: 1, b2: -4, c2: -2 }, canonical: '3x + 2y = 12; x - 4y = -2', description: 'Medium system' },
      { type: 'system', difficulty: 'medium', coefficients: { a1: 4, b1: -3, c1: 1, a2: 2, b2: 5, c2: 13 }, canonical: '4x - 3y = 1; 2x + 5y = 13', description: 'Medium difficulty' },
      { type: 'system', difficulty: 'hard', coefficients: { a1: 5, b1: 2, c1: 8, a2: 3, b2: -4, c2: 6 }, canonical: '5x + 2y = 8; 3x - 4y = 6', description: 'Complex system' },
      { type: 'system', difficulty: 'hard', coefficients: { a1: 7, b1: -3, c1: 11, a2: 2, b2: 5, c2: 1 }, canonical: '7x - 3y = 11; 2x + 5y = 1', description: 'Advanced system' },
    ];

    await Equation.insertMany(samples);
    console.log(`🌱 Seeded ${samples.length} equations successfully!`);
    
    // Show summary by difficulty
    const easyCount = samples.filter(s => s.difficulty === 'easy').length;
    const mediumCount = samples.filter(s => s.difficulty === 'medium').length;
    const hardCount = samples.filter(s => s.difficulty === 'hard').length;
    
    console.log(`📊 Summary: ${easyCount} Easy, ${mediumCount} Medium, ${hardCount} Hard equations`);
    
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

run();


