/**
 * Application Router Module
 * 
 * This module defines all the HTTP routes for the Shuffled Questions Game.
 * It follows RESTful API design principles and maps URLs to controller functions.
 * 
 * Available Routes:
 * - GET  /           : Serve the main game interface
 * - POST /generate2  : Generate new AI-powered question data
 * - POST /check-answer : Validate user's word arrangement
 * 
 * The router uses the MVC pattern, delegating business logic to controller functions
 * while maintaining clean separation of concerns.
 * 
 * @author [Your Name]
 * @version 1.0.0
 */

const express = require('express');
const router = express.Router();

// Import controller functions that handle the business logic
const controller = require('../controller/controller');

/**
 * Route: GET /
 * Purpose: Serve the main game interface
 * Controller: controller.home
 * Description: Renders the main EJS template with the game interface
 */
router.get('/', controller.home);

/**
 * Route: POST /generate2
 * Purpose: Generate new question using AI
 * Controller: controller.generate2
 * Request Body: None required
 * Response: JSON object with answer, shuffled words, and question word count
 * Description: Calls Google Gemini AI to create a new word puzzle question
 */
router.post('/generate2', controller.generate2);

/**
 * Route: POST /check-answer
 * Purpose: Validate user's word arrangement
 * Controller: controller.check_answer
 * Request Body: { sequence: string[] } - Array of words in user's order
 * Response: JSON object with validation result and correct answer if wrong
 * Description: Compares user's word sequence with the correct question formation
 */
router.post('/check-answer', controller.check_answer);

// Export the router to be used in the main application
module.exports = router;