// ─────────────────────────────────────────
// server.js — Entry point of the application
// Initialises Express, middleware, routes and starts the server
// ─────────────────────────────────────────

// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Import global error handler middleware
const errorHandler = require('./middleware/errorHandler');

// Import model functions to create database tables on startup
const { createUsersTable } = require('./models/userModel');
const { createResourcesTable } = require('./models/resourceModel');

// Import route handlers
const userRoutes = require('./routes/userRoutes');
const resourceRoutes = require('./routes/resourceRoutes');

// Initialise Express app
const app = express();

// Read port from .env file or default to 5000
const PORT = process.env.PORT || 5000;

// ── Middleware ──────────────────────────────
// Allow requests from the frontend (Cross Origin Resource Sharing)
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json({ limit: '10mb' }));

// ── Database Setup ──────────────────────────
// Create tables if they do not already exist
createUsersTable();
createResourcesTable();

// ── Routes ──────────────────────────────────
// All user related endpoints — /api/users
app.use('/api/users', userRoutes);

// All resource related endpoints — /api/resources
app.use('/api/resources', resourceRoutes);

// ── Test Route ───────────────────────────────
// Visit http://localhost:5000 to confirm server is running
app.get('/', (req, res) => {
  res.json({ message: 'Resource Sharing Hub API is running!' });
});

// ── Global Error Handler ─────────────────────
// Must be last — catches all errors passed via next(error)
app.use(errorHandler);

// ── Start Server ─────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});