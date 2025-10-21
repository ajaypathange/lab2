const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 4000;

// Mongo connection - supports both local and Atlas
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/equation_explorer_pro';

const connectAndStart = async () => {
  try {
    await mongoose.connect(mongoUri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log(`✅ Connected to MongoDB: ${mongoUri.includes('mongodb.net') ? 'Atlas' : 'Local'}`);

    // Only listen when not running in a serverless environment
    if (require.main === module) {
      app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
    }
  } catch (err) {
    console.error('❌ Mongo connection error:', err.message);
    process.exit(1);
  }
};

connectAndStart();

module.exports = app;


