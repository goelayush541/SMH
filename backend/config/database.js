const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // For demo purposes, we'll use a local MongoDB
    // In production, this would be a connection string from environment variables
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/investorshield', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;