/**
 * Database Configuration Module
 * 
 * This module handles the MongoDB database connection using Mongoose ODM.
 * It establishes a connection to the local MongoDB instance and provides
 * connection status logging for debugging and monitoring purposes.
 * 
 * Database Details:
 * - Database Name: nodex
 * - Connection: Local MongoDB instance
 * - Port: 27017 (default MongoDB port)
 * - ODM: Mongoose for object modeling
 * 
 * @author [Your Name]
 * @version 1.0.0
 */

const mongoose = require('mongoose');

// Database connection configuration
const DB_HOST = '127.0.0.1';           // Local MongoDB host
const DB_PORT = '27017';               // Default MongoDB port
const DB_NAME = 'nodex';               // Database name for the application

// Construct connection string
const CONNECTION_STRING = `mongodb://${DB_HOST}:${DB_PORT}/${DB_NAME}`;

// Connection options for optimal performance and compatibility
const CONNECTION_OPTIONS = {
    useNewUrlParser: true,      // Use new URL parser to avoid deprecation warnings
    useUnifiedTopology: true    // Use new Server Discover and Monitoring engine
};

// Establish database connection
mongoose.connect(CONNECTION_STRING, CONNECTION_OPTIONS)
    .then(() => {
        console.log('✅ Database Connected Successfully!');
        console.log(`📊 Connected to: ${DB_NAME} database`);
        console.log(`🔗 Connection String: ${CONNECTION_STRING}`);
    })
    .catch((error) => {
        console.error('❌ Database Connection Error:');
        console.error('Error Details:', error.message);
        console.error('Please ensure MongoDB is running on the specified host and port');
        
        // In production, you might want to exit the process or implement retry logic
        process.exit(1);
    });

// Connection event listeners for monitoring
mongoose.connection.on('connected', () => {
    console.log('🔄 Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (error) => {
    console.error('🚨 Mongoose connection error:', error);
});

mongoose.connection.on('disconnected', () => {
    console.log('🔌 Mongoose disconnected from MongoDB');
});

// Graceful shutdown handling
process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('🛑 Database connection closed due to application termination');
    process.exit(0);
});

// Export the mongoose instance for use in other modules
module.exports = mongoose;
