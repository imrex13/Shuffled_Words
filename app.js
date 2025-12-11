
/**
 * Shuffled Questions Game - Main Application Entry Point
 * 
 * This is the main server file for the AI-powered word puzzle game.
 * It sets up an Express.js server with EJS templating, CORS configuration,
 * and integrates with Google Gemini AI for dynamic content generation.
 * 
 * Features:
 * - RESTful API for game operations
 * - Real-time question generation using AI
 * - Interactive word arrangement gameplay
 * - MongoDB integration for data persistence
 * 
 * @author [Your Name]
 * @version 1.0.0
 */

// Import required dependencies
const express = require('express');           // Web application framework
const cors = require('cors');                 // Cross-Origin Resource Sharing middleware
const bp = require('body-parser');            // Request body parsing middleware
const expressLayout = require('express-ejs-layouts'); // Layout support for EJS templates

// Initialize Express application
const app = express();

// Define server configuration
const PORT = 3000;

// CORS Configuration
// Allow cross-origin requests for development environment
// In production, this should be restricted to specific domains
app.use(cors());

// More secure CORS configuration for production
app.use(cors({
  origin: 'http://localhost:3000',    // Frontend application URL
  methods: ['GET', 'POST'],           // Allowed HTTP methods
  allowedHeaders: ['Content-Type']    // Allowed request headers
}));

// Middleware Configuration
// Parse JSON request bodies (for API endpoints)
app.use(bp.json());

// Serve static files from the 'public' directory
// This includes CSS, JavaScript, and image files
app.use(express.static('public'));

// Parse URL-encoded request bodies (for form submissions)
app.use(express.urlencoded({ extended: true }));

// Template Engine Configuration
// Use EJS layouts for consistent page structure
app.use(expressLayout);
app.set('layout', './layout/main');    // Set main layout template
app.set('view engine', 'ejs');        // Set EJS as the template engine

// Route Configuration
// Import and use the main router for all application routes
const router = require('./server/router/router');
app.use(router);

// Start the Server
// Listen on the specified port and log server status
app.listen(PORT, () => {
  console.log(`🚀 Shuffled Questions Game server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});