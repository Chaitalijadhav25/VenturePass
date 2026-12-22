const mongoose = require('mongoose');

// Controllers contain the request-handling logic for a route.
const getHealth = (req, res) => {
  // readyState 1 means Mongoose has an active database connection.
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(200).json({
    success: true,
    message: 'VenturePass backend is running',
    database: databaseConnected ? 'connected' : 'disconnected',
  });
};

module.exports = { getHealth };
