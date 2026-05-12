const { getAIResponse, intentDetection, generateSessionTitle, generateSpeech } = require('../services/aiService');
const Conversation = require('../models/Conversation');
const Session = require('../models/Session');
const User = require('../models/User');
const axios = require('axios');

const RENDERING_SERVER_URL = 'http://localhost:8080';


const socketHandler = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join_session', (sessionId) => {
      socket.join(sessionId);
    });

    socket.on('send_message', async (data) => {
      const { sessionId, message, userId } = data;

      try {
        // 1. Save User Message
        const userMsg = await Conversation.create({
          sessionId,
          role: 'user',
          message
        });

        // 2. Auto-Summarization (if it's the first message)
        const msgCount = await Conversation.countDocuments({ sessionId });
        if (msgCount === 1) {
          const newTitle = await generateSessionTitle(message);
          await Session.findByIdAndUpdate(sessionId, { sessionTitle: newTitle });
          io.to(sessionId).emit('session_updated', { sessionId, newTitle });
        }

        // 3. Intent & Skill Detection
        const intent = await intentDetection(message);
        
        if (intent.type === 'command') {
          const assistantMsg = await Conversation.create({
            sessionId,
            role: 'assistant',
            message: `Executing command: ${intent.action.replace('_', ' ')}`
          });
          io.to(sessionId).emit('receive_message', { ...assistantMsg._doc, command: intent.action, sentiment: 'neutral' });
          return;
        }

        // 4. AI Response with Sentiment & Persona
        const user = await User.findById(userId);
        const history = await Conversation.find({ sessionId }).sort({ timestamp: -1 }).limit(10);
        const formattedHistory = history.reverse();

        const aiResult = await getAIResponse(formattedHistory, message, user);

        // 5. Generate High-Quality Speech
        const audioUrl = await generateSpeech(aiResult.text, sessionId);

        const assistantMsg = await Conversation.create({
          sessionId,
          role: 'assistant',
          message: aiResult.text,
          audioUrl: audioUrl
        });

        io.to(sessionId).emit('receive_message', { 
          ...assistantMsg._doc, 
          sentiment: aiResult.sentiment,
          audioUrl: audioUrl
        });

        // 6. Trigger AI Rendering Server (Async)
        if (audioUrl) {
          // We don't await this as it might take time
          axios.post(`${RENDERING_SERVER_URL}/generate-talking-head`, {
            text: aiResult.text,
            audioUrl: audioUrl,
            sessionId: sessionId
          }).catch(err => console.log("Rendering server not reachable yet. Skipping animation."));
        }

        // Update session updatedAt
        await Session.findByIdAndUpdate(sessionId, { updatedAt: new Date() });

      } catch (error) {
        console.error('Socket Error:', error);
        socket.emit('error', { message: 'Failed to process message' });
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected');
    });
  });
};

module.exports = socketHandler;

