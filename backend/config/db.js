const mongoose = require('mongoose');

// Establish the database connection before the HTTP server is started.
const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('MONGODB_URI is required. Add it to backend/.env.');
  }

  try {
    const connection = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    // Do not log the error object: driver messages can sometimes contain URI details.
    console.error('MongoDB connection failed.');
    throw new Error('MongoDB connection failed.');
  }
};

module.exports = connectDB;
