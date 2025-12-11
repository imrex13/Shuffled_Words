# 🌀 Shuffled Questions Game

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

> An interactive AI-powered word puzzle game that challenges users to arrange shuffled words into correct questions using Google's Gemini AI for dynamic content generation.

## 🎯 Problem Statement & Solution

**Problem**: Traditional word puzzle games rely on static, pre-written content that becomes repetitive and loses engagement over time. Educational tools often lack the dynamic content generation needed to maintain student interest.

**Solution**: This application leverages Google's Gemini AI to generate unlimited, unique word puzzles in real-time, providing an ever-fresh gaming experience that combines entertainment with educational value.

## ✨ Key Features

### 🤖 AI-Powered Content Generation
- **Dynamic Question Creation**: Uses Google Gemini API to generate unique questions with corresponding shuffled word lists
- **Intelligent Validation**: AI ensures generated content follows proper question formation rules
- **Contextual Distractors**: Includes semantically unrelated words to increase difficulty

### 🎮 Interactive Gameplay
- **Drag-and-Drop Interface**: Intuitive word arrangement system with visual feedback
- **Real-time Validation**: Instant answer checking with detailed feedback
- **Progressive Difficulty**: Varying question complexity and word count

### 🎨 Modern User Experience
- **Dark Theme Design**: Eye-friendly interface with smooth animations
- **Responsive Layout**: Optimized for desktop and mobile devices
- **Visual Feedback**: Color-coded success/error states and loading indicators

## 🏗 System Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API    │    │  External APIs  │
│                 │    │                  │    │                 │
│ • EJS Templates │◄──►│ • Express.js     │◄──►│ • Google Gemini │
│ • Vanilla JS    │    │ • RESTful Routes │    │ • MongoDB Atlas │
│ • CSS3 Styling  │    │ • MVC Pattern    │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌──────────────────┐
                    │   Data Layer     │
                    │                  │
                    │ • Mongoose ODM   │
                    │ • Game Sessions  │
                    │ • Validation     │
                    └──────────────────┘
```

## 🛠 Technology Stack

### Backend Technologies
- **Node.js**: Runtime environment for server-side JavaScript
- **Express.js**: Web application framework for routing and middleware
- **EJS**: Embedded JavaScript templating engine
- **Mongoose**: MongoDB object modeling for Node.js
- **CORS**: Cross-Origin Resource Sharing middleware

### Frontend Technologies
- **Vanilla JavaScript**: Client-side interactivity and API communication
- **CSS3**: Modern styling with flexbox and animations
- **HTML5**: Semantic markup structure

### External Services
- **Google Gemini AI**: Advanced language model for content generation
- **MongoDB**: NoSQL database for session management

### Development Tools
- **dotenv**: Environment variable management
- **body-parser**: Request body parsing middleware
- **express-ejs-layouts**: Layout support for EJS templates

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Google Gemini API key

### Step-by-Step Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/[YOUR_USERNAME]/shuffled-questions-game.git
   cd shuffled-questions-game
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   # Create .env file in root directory
   echo "GEMINI_API_KEY=your_gemini_api_key_here" > .env
   ```

4. **Database Setup**
   ```bash
   # Ensure MongoDB is running locally on port 27017
   # Or update connection string in server/database/database.js for MongoDB Atlas
   ```

5. **Start the Application**
   ```bash
   npm start
   # or
   node app.js
   ```

6. **Access the Game**
   ```
   Open your browser and navigate to: http://localhost:3000
   ```

## 📡 API Documentation

### Endpoints Overview

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/` | Serve main game interface | None | HTML page |
| POST | `/generate2` | Generate new question | None | Game data object |
| POST | `/check-answer` | Validate user answer | `{sequence: string[]}` | Validation result |

### Detailed API Specifications

#### Generate New Question
```javascript
POST /generate2
Content-Type: application/json

// Response
{
  "answer": "SUN",
  "shuffledWords": ["what", "rises", "morning", "the", "in", "blue", "quickly"],
  "questionWordCount": 5
}
```

#### Check Answer
```javascript
POST /check-answer
Content-Type: application/json

// Request
{
  "sequence": ["what", "rises", "in", "the", "morning"]
}

// Response
{
  "correct": true,
  "correctAnswer": null  // or the correct question if wrong
}
```

## 📁 Project Structure

```
shuffled-questions-game/
├── 📁 server/
│   ├── 📁 controller/
│   │   └── controller.js      # Business logic and API handlers
│   ├── 📁 database/
│   │   └── database.js        # MongoDB connection configuration
│   ├── 📁 models/             # Database models (currently unused)
│   └── 📁 router/
│       └── router.js          # API route definitions
├── 📁 views/
│   ├── 📁 layout/
│   │   └── main.ejs           # Main layout template
│   ├── 📁 partials/           # Reusable template components
│   └── index.ejs              # Main game interface
├── 📁 public/                 # Static assets
│   ├── 📁 css/                # Stylesheets
│   ├── 📁 js/                 # Client-side JavaScript
│   └── 📁 img/                # Images and icons
├── 📁 node_modules/           # Dependencies
├── .env                       # Environment variables
├── app.js                     # Application entry point
├── package.json               # Project configuration
└── package-lock.json          # Dependency lock file
```

## 🎮 How to Play

1. **Start a New Game**: Click "New Question" to generate a fresh puzzle
2. **Read the Answer**: The target answer is displayed at the top
3. **Arrange Words**: Click on shuffled words to place them in sequence slots
4. **Form the Question**: Create a grammatically correct question that leads to the given answer
5. **Submit**: Click "Check Answer" to validate your solution
6. **Get Feedback**: Receive immediate feedback with the correct answer if needed

## 🧠 Challenges Faced & Solutions

### 1. AI Response Consistency
**Challenge**: Ensuring Gemini AI generates properly formatted JSON responses consistently.
**Solution**: Implemented robust prompt engineering with strict formatting rules and comprehensive validation functions.

### 2. Game State Management
**Challenge**: Maintaining game session data between API calls without persistent storage.
**Solution**: Used server-side session variables with proper error handling and validation.

### 3. Word Arrangement Logic
**Challenge**: Creating an intuitive interface for word selection and arrangement.
**Solution**: Developed a slot-based system with visual feedback and click-to-remove functionality.

### 4. API Error Handling
**Challenge**: Managing external API failures and rate limits gracefully.
**Solution**: Implemented comprehensive try-catch blocks with user-friendly error messages and fallback mechanisms.

## 🔮 Future Improvements

### Short-term Enhancements
- [ ] **Difficulty Levels**: Easy, Medium, Hard modes with varying complexity
- [ ] **Score System**: Points based on speed and accuracy
- [ ] **Hint System**: Progressive hints for struggling players
- [ ] **Sound Effects**: Audio feedback for interactions

### Long-term Features
- [ ] **User Accounts**: Save progress and statistics
- [ ] **Multiplayer Mode**: Real-time competitive gameplay
- [ ] **Custom Categories**: Subject-specific questions (Science, History, etc.)
- [ ] **Mobile App**: React Native or Flutter implementation
- [ ] **Analytics Dashboard**: Game performance and user behavior insights

### Technical Improvements
- [ ] **Database Integration**: Persistent game history and user data
- [ ] **Caching System**: Redis for improved performance
- [ ] **Testing Suite**: Unit and integration tests
- [ ] **Docker Deployment**: Containerized application setup
- [ ] **CI/CD Pipeline**: Automated testing and deployment

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**[Raghu]**
- GitHub: [@imrex13](https://github.com/imrex13)
- LinkedIn: [Raghu](https://linkedin.com/in/raghu-a-a12275238)
- Email: raghuarunkumar13@example.com

## 🙏 Acknowledgments

- Google Gemini AI for providing the language model API
- MongoDB for the database solution
- Express.js community for the excellent framework
- All contributors and testers who helped improve this project

---

⭐ **Star this repository if you found it helpful!**