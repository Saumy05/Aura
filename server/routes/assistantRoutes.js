const express = require('express');
const router = express.Router();
const { getSessions, createSession, getHistory, deleteSession, deleteAllSessions } = require('../controllers/assistantController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.get('/sessions', getSessions);
router.post('/sessions', createSession);
router.get('/history/:sessionId', getHistory);
router.delete('/sessions', deleteAllSessions);
router.delete('/sessions/:sessionId', deleteSession);

module.exports = router;
