#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 MongoDB Atlas Setup Helper\n');

rl.question('Enter your MongoDB Atlas connection string: ', (connectionString) => {
  if (!connectionString || !connectionString.includes('mongodb+srv://')) {
    console.log('❌ Invalid connection string. Please provide a valid Atlas connection string.');
    rl.close();
    return;
  }

  const envContent = `MONGODB_URI=${connectionString}
PORT=4000`;

  const envPath = path.join(__dirname, '.env');
  
  try {
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Created backend/.env file with Atlas connection');
    console.log('🌱 You can now run: npm run seed');
    console.log('🚀 Then start the app with: npm run dev');
  } catch (error) {
    console.log('❌ Error creating .env file:', error.message);
  }
  
  rl.close();
});
