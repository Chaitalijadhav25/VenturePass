require('dotenv').config();

const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/healthRoutes');

// Express is the application/server framework used to handle HTTP requests.
const app = express();
const PORT = process.env.PORT || 5000;

// Parse incoming JSON request bodies before routes handle the request.
app.use(express.json());

// Restrict browser requests to the configured frontend origin.
// If CORS_ORIGIN is not set, allow requests from any origin.
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
}));

// Application routes are mounted under their API prefix.
app.use('/api', healthRoutes);

// Keep unknown API paths from falling through to a generic Express response.
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API route not found',
  });
});

// Start only the HTTP server; MongoDB is intentionally not connected yet.
app.listen(PORT, () => {
  console.log(`VenturePass backend running on port ${PORT}`);
});
