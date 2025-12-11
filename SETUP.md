# 🚀 Quick Setup Guide

## Prerequisites

Before running this project, ensure you have:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/atlas)
- **Google Gemini API Key** - [Get one here](https://ai.google.dev/)

## Installation Steps

### 1. Clone and Install
```bash
git clone https://github.com/[your-username]/shuffled-questions-game.git
cd shuffled-questions-game
npm install
```

### 2. Environment Setup
```bash
# Copy the environment template
cp .env.example .env

# Edit .env file and add your Gemini API key
# GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Database Setup
```bash
# Start MongoDB locally (if using local installation)
mongod

# Or configure MongoDB Atlas connection string in .env
# DB_CONNECTION_STRING=mongodb+srv://username:password@cluster.mongodb.net/nodex
```

### 4. Run the Application
```bash
# Development mode (with auto-restart)
npm run dev

# Or production mode
npm start
```

### 5. Access the Game
Open your browser and go to: `http://localhost:3000`

## Troubleshooting

### Common Issues

**MongoDB Connection Error**
- Ensure MongoDB is running locally on port 27017
- Check your connection string in the database configuration

**Gemini API Error**
- Verify your API key is correct in the .env file
- Check your API quota and billing status

**Port Already in Use**
- Change the PORT in .env file or stop other applications using port 3000

### Getting Help

If you encounter issues:
1. Check the console logs for detailed error messages
2. Ensure all prerequisites are properly installed
3. Verify your .env configuration matches .env.example
4. Check that your API key has proper permissions

## Development

### Project Structure
```
shuffled-questions-game/
├── app.js                 # Main application entry point
├── server/
│   ├── controller/        # Business logic
│   ├── database/          # Database configuration
│   └── router/           # API routes
├── views/                # EJS templates
├── public/               # Static assets
└── docs/                # Documentation
```

### Available Scripts
- `npm start` - Run in production mode
- `npm run dev` - Run in development mode with auto-restart
- `npm test` - Run tests (to be implemented)

### Environment Variables
- `GEMINI_API_KEY` - Your Google Gemini API key (required)
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)
- `DB_CONNECTION_STRING` - MongoDB connection string

## Next Steps

After setup, you can:
1. Generate new questions using the "New Question" button
2. Arrange shuffled words to form correct questions
3. Get instant feedback on your answers
4. Explore the code to understand the AI integration

Enjoy playing and learning! 🎮