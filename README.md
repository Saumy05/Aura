# Aura | AI-Powered Voice Assistant Platform

Aura is a production-ready full-stack MERN application inspired by Jarvis and Siri. It features real-time voice interaction, futuristic Glassmorphism UI, and persistent conversation history.

## 🚀 Features

- **Voice Intelligence**: Real-time Speech-to-Text (STT) and Text-to-Speech (TTS) using Web Speech API.
- **Conversational AI**: Powered by Google Gemini 1.5 Flash for natural, context-aware responses.
- **Futuristic UI**: Premium Glassmorphism design with animated waveforms and glowing effects.
- **Real-time Sync**: Socket.IO integration for instant assistant responses.
- **Session Management**: Persistent MongoDB storage for multiple chat sessions and history.
- **Secure Auth**: JWT-based authentication with protected routes and persistent login.
- **Command Execution**: Supports voice commands like "Open YouTube", "Open Google", etc.

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS, Framer Motion, Lucide React
- **Backend**: Node.js, Express.js, Socket.IO
- **Database**: MongoDB (Mongoose)
- **AI**: Google Generative AI (Gemini API)
- **Voice**: Web Speech API

## 📦 Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- Gemini API Key

### Backend Setup
1. Navigate to `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   GEMINI_API_KEY=your_gemini_api_key
   ```
4. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🔌 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Assistant
- `GET /api/assistant/sessions` - Get all sessions
- `POST /api/assistant/sessions` - Create new session
- `GET /api/assistant/history/:sessionId` - Get conversation history
- `DELETE /api/assistant/sessions/:sessionId` - Delete session

## 🛡️ Security
- JWT for stateful authentication
- Password hashing with Bcrypt
- Helmet.js for security headers
- CORS configuration
- Rate limiting (optional implementation)

## 🎨 UI Design
The application uses a **Glassmorphism** design system:
- `backdrop-filter: blur(12px)`
- Semi-transparent border colors
- Vibrant cyan and purple gradients
- Animated waveforms for voice activity

## 📜 License
MIT License
