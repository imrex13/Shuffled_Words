/**
 * Game Controller Module
 * 
 * This module contains all the business logic for the Shuffled Questions Game.
 * It handles AI integration with Google Gemini, game state management,
 * and user interaction processing.
 * 
 * Key Features:
 * - AI-powered question generation using Google Gemini API
 * - Real-time answer validation and feedback
 * - Robust error handling and input validation
 * - Session-based game state management
 * 
 * @author [Your Name]
 * @version 1.0.0
 */

// Import required dependencies
const db = require('../database/database');    // Database connection
const express = require('express');
const bp = require('body-parser');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

// Get Google Gemini API key from environment variables
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Validate that API key is available
if (!GEMINI_API_KEY) {
    console.error('❌ GEMINI_API_KEY not found in environment variables');
    console.error('Please add your Google Gemini API key to the .env file');
    process.exit(1);
}

const app = express();

// Middleware for parsing request bodies
app.use(bp.urlencoded({ extended: false }));
app.use(bp.json());



/**
 * AI Prompt Template for Question Generation
 * 
 * This prompt is carefully engineered to ensure consistent, high-quality
 * question generation from Google Gemini AI. It includes specific formatting
 * requirements and examples to guide the AI's response structure.
 */
const prompt = `Prompt:
Generate a "Shuffled Questions" game item.

Provide a one-word answer first, clearly labeled as "Answer:".

Then, provide a list of approximately 7-9 shuffled words, clearly labeled as "Shuffled Words:". This list should contain all the necessary words to form a concise question that the provided answer would directly satisfy and dont forget to add the 'wh' words in the shuffled Words. Additionally, include 3-5 distractor words in the shuffled list that are semantically and grammatically unrelated to the correct question.

Finally, provide the correct, concise question that can be formed from the relevant shuffled words, clearly labeled as "Correct Question:".

Example:
Answer: SUN
Shuffled Words:  blue, quickly, the, moon, morning, in, car, what, rises
Correct Question: What rises in the morning?
 Respond in JSON format with keys: Answer, Shuffled Words, and Correct Question.
Give me only the json and no words before or after the json and  no typical responce`;

/**
 * Home Route Controller
 * 
 * Renders the main game interface using EJS templating.
 * This serves as the entry point for users to access the game.
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.home = async (req, res) => {
    try {
        // Render the main game interface template
        res.render('index');
    } catch (error) {
        console.error('Error rendering home page:', error);
        res.status(500).send('Error loading the game interface');
    }
}


/**
 * Game Session Management
 * 
 * Store the current game data in server memory for validation purposes.
 * In a production environment, this should be stored in a database or cache
 * to support multiple concurrent users and server restarts.
 */
let currentGameData = null;

/**
 * Game Data Validation Function
 * 
 * Validates the structure and content of AI-generated game data to ensure
 * it meets the requirements for a playable word puzzle game.
 * 
 * Validation Rules:
 * - Must contain Answer, Shuffled Words, and Correct Question
 * - Shuffled words must contain all words needed for the correct question
 * - Must include at least one WH word (what, where, when, who, why, how)
 * - Question must be formable from the provided shuffled words
 * 
 * @param {Object} gameData - The game data object from AI response
 * @param {string} gameData.Answer - The one-word answer
 * @param {string[]} gameData["Shuffled Words"] - Array of shuffled words
 * @param {string} gameData["Correct Question"] - The correct question string
 * @returns {boolean} - Returns true if validation passes
 * @throws {Error} - Throws error with specific validation failure message
 */
function validateGameData(gameData) {
  // Check for required fields
  if (!gameData || !gameData.Answer || !gameData["Shuffled Words"] || !gameData["Correct Question"]) {
    throw new Error("Missing required fields in response");
  }

  // Validate that the correct question can be formed from shuffled words
  const questionWords = gameData["Correct Question"].replace('?', '').split(' ');
  const shuffledWords = gameData["Shuffled Words"];
  
  // Find any words in the question that aren't available in shuffled words
  const missingWords = questionWords.filter(word => 
    !shuffledWords.includes(word.toLowerCase())
  );

  if (missingWords.length > 0) {
    throw new Error(`Missing words in shuffled list: ${missingWords.join(', ')}`);
  }

  // Ensure at least one WH word is present for proper question formation
  const whWords = ['what', 'where', 'when', 'who', 'why', 'how'];
  const hasWhWord = shuffledWords.some(word => whWords.includes(word.toLowerCase()));
  
  if (!hasWhWord) {
    throw new Error("Shuffled words must include a WH word (what/where/etc)");
  }

  return true;
}




/**
 * Generate New Question Controller
 * 
 * This function handles the generation of new word puzzle questions using
 * Google's Gemini AI. It sends a carefully crafted prompt to the AI,
 * validates the response, and returns formatted game data to the client.
 * 
 * Process Flow:
 * 1. Send structured prompt to Gemini AI
 * 2. Parse and validate AI response
 * 3. Store game data for later validation
 * 4. Return formatted data to frontend
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.generate2 = async (req, res) => {
    try {
        // Enhanced prompt with strict formatting requirements
        const enhancedPrompt = `Generate a "Shuffled Questions" game item strictly following these rules:

1. Provide a one-word "Answer" (e.g., "Paris")
2. Create "Shuffled Words" (7-9 words) that MUST include:
   - All words needed to form the question (including the WH word)
   - 3-5 unrelated distractor words
3. Provide the "Correct Question" that uses some of the shuffled words

FORMAT REQUIREMENTS:
- MUST include the WH word ("what", "where", etc.) in shuffled words
- MUST return ONLY pure JSON with these exact keys:
  {
    "Answer": string,
    "Shuffled Words": string[],
    "Correct Question": string
  }
- NO additional text before/after the JSON
- NO markdown formatting 

EXAMPLE:
{
  "Answer": "SUN",
  "Shuffled Words": ["what", "rises", "the", "morning", "in", "blue", "quickly"],
  "Correct Question": "What rises in the morning?"
}

Now generate a new game item following ALL these rules exactly`;

        // Prepare the API request payload for Gemini
        const payload = {
            contents: [{
                parts: [{ text: enhancedPrompt }]
            }]
        };

        // Make API call to Google Gemini
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, 
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            }
        );

        // Check if API request was successful
        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Gemini API request failed: ${error}`);
        }

        // Parse the API response
        const data = await response.json();
        const responseText = data.candidates[0].content.parts[0].text;
        
        // Extract JSON from the AI response (handles cases where AI adds extra text)
        const jsonStart = responseText.indexOf('{');
        const jsonEnd = responseText.lastIndexOf('}') + 1;
        const jsonString = responseText.slice(jsonStart, jsonEnd);
        
        // Log the extracted JSON for debugging purposes
        console.log('📝 Raw JSON String from AI:', jsonString);

        // Parse and validate the game data
        currentGameData = JSON.parse(jsonString);
        validateGameData(currentGameData); // Throws error if validation fails
        
        // Log successful generation
        console.log('✅ Successfully generated new question:', currentGameData.Answer);
        
        // Send formatted response to frontend (only necessary data)
        res.json({
            answer: currentGameData.Answer,
            shuffledWords: currentGameData["Shuffled Words"],
            questionWordCount: currentGameData["Correct Question"].split(' ').length
        });

    } catch (error) {
        // Comprehensive error handling with detailed logging
        console.error('❌ Error in generate2 controller:', error.message);
        console.error('Error stack:', error.stack);
        
        res.status(500).json({ 
            error: 'Failed to generate valid game data',
            details: error.message,
            timestamp: new Date().toISOString()
        });
    }
}

/**
 * Answer Validation Controller
 * 
 * This function validates the user's word arrangement against the correct
 * question formation. It performs case-insensitive comparison and provides
 * detailed feedback to help users understand their mistakes.
 * 
 * Validation Process:
 * 1. Check for active game session
 * 2. Normalize both user input and correct answer
 * 3. Compare word sequences
 * 4. Return validation result with feedback
 * 
 * @param {Object} req - Express request object
 * @param {Object} req.body.sequence - Array of words in user's arrangement
 * @param {Object} res - Express response object
 */
exports.check_answer = async (req, res) => {
    try {
        // Log the received user sequence for debugging
        console.log("📥 Received user sequence:", req.body.sequence);
        
        // Validate that there's an active game session
        if (!currentGameData) {
            throw new Error("No active game session found. Please generate a new question first.");
        }

        // Extract user's word sequence from request
        let userSequence = req.body.sequence;
        
        // Get the correct question and convert to word array
        let correctSequence = currentGameData["Correct Question"].replace('?', '').split(' ');
        
        // Normalize both sequences for accurate comparison
        // Convert to lowercase and trim whitespace
        correctSequence = correctSequence.map(word => word.trim().toLowerCase());
        userSequence = userSequence.map(word => word.trim().toLowerCase());
        
        // Log both sequences for debugging
        console.log('👤 User Sequence (normalized):', userSequence);
        console.log('✅ Correct Sequence (normalized):', correctSequence);

        // Compare the sequences by joining them into strings
        const userAnswer = userSequence.join(' ');
        const correctAnswer = correctSequence.join(' ');
        const isCorrect = userAnswer === correctAnswer;

        // Log the comparison result
        if (isCorrect) {
            console.log('🎉 User answered correctly!');
        } else {
            console.log('❌ User answer incorrect');
            console.log(`Expected: "${correctAnswer}"`);
            console.log(`Received: "${userAnswer}"`);
        }

        // Send validation result to frontend
        res.json({
            correct: isCorrect,
            correctAnswer: isCorrect ? null : currentGameData["Correct Question"],
            userAnswer: userSequence.join(' '),
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        // Comprehensive error handling with detailed logging
        console.error('❌ Error in check_answer controller:', error.message);
        console.error('Error details:', error);
        
        res.status(500).json({ 
            error: "Error validating the answer",
            details: error.message,
            timestamp: new Date().toISOString()
        });
    }
};







