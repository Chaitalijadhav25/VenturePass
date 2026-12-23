const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from this backend project's .env file.
// This works even when the server is started from the repository root.
const envPath = path.join(__dirname, '.env');
const dotenvResult = dotenv.config({ path: envPath, quiet: true });

if (dotenvResult.error && dotenvResult.error.code !== 'ENOENT') {
  console.error('Unable to load backend/.env.');
}

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const healthRoutes = require('./routes/healthRoutes');
const competitionRoutes = require('./routes/competitionRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Parse JSON request bodies sent by clients.
app.use(express.json());

// Support a single frontend origin or a comma-separated origin list.
const corsOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin: corsOrigins.length > 0 ? corsOrigins : '*',
}));

// Mount application routes under the shared API prefix.
app.use('/api', healthRoutes);
app.use('/api', competitionRoutes);

// API 404 handling and centralized error handling run after application routes.
app.use('/api', notFoundHandler);
app.use(errorHandler);

let httpServer;

const startServer = async () => {
  try {
    await connectDB();

    httpServer = app.listen(PORT, () => {
      console.log(`VenturePass backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Server startup aborted: ${error.message}`);
    process.exit(1);
  }
};

// Close active HTTP and MongoDB resources on a termination signal.
const gracefulShutdown = async (signal) => {
  console.log(`${signal} received. Shutting down gracefully.`);

  try {
    if (httpServer) {
      await new Promise((resolve, reject) => {
        httpServer.close((error) => (error ? reject(error) : resolve()));
      });
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error(`Graceful shutdown failed: ${error.message}`);
    process.exit(1);
  }
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

startServer();
