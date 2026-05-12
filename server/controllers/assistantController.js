const Session = require('../models/Session');
const Conversation = require('../models/Conversation');

// @desc    Get all sessions for a user
exports.getSessions = async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new session
exports.createSession = async (req, res) => {
  try {
    const session = await Session.create({
      userId: req.user.id,
      sessionTitle: req.body.title || 'New Conversation'
    });
    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get conversation history for a session
exports.getHistory = async (req, res) => {
  try {
    const history = await Conversation.find({ sessionId: req.params.sessionId }).sort({ timestamp: 1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a session
exports.deleteSession = async (req, res) => {
  try {
    await Session.findByIdAndDelete(req.params.sessionId);
    await Conversation.deleteMany({ sessionId: req.params.sessionId });
    res.json({ message: 'Session deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete all sessions for a user
exports.deleteAllSessions = async (req, res) => {
  try {
    await Session.deleteMany({ userId: req.user.id });
    await Conversation.deleteMany({ userId: req.user.id });
    res.json({ message: 'All history cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
