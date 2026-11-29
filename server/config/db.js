const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/marketconnect';
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✓ MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.warn(`! MongoDB Connection Notice: ${error.message}`);
    console.warn('  Ensure mongod is running locally or specify MONGO_URI in server/.env');
    // We throw or handle gracefully depending on caller
    throw error;
  }
};

module.exports = connectDB;
