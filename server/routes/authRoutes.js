const express = require('express');
const router = express.Router();
const { syncUser, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/sync', protect, syncUser);
router.put('/profile', protect, updateProfile);

module.exports = router;
