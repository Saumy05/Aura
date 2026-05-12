const User = require('../models/User');
const admin = require('../config/firebaseAdmin');
const { sendLoginAlert } = require('../utils/emailService');

// @desc    Sync Firebase user with MongoDB
// @route   POST /api/auth/sync
exports.syncUser = async (req, res) => {
  try {
    const { email, name, firebaseId } = req.body;
    
    // Verify token (middleware usually does this, but we'll do a quick check if needed)
    // For now, assume token is verified by middleware 'protect'
    
    let user = await User.findOne({ firebaseId });
    
    if (!user) {
      // Check if user exists with email but no firebaseId (legacy or other provider)
      user = await User.findOne({ email });
      if (user) {
        user.firebaseId = firebaseId;
        await user.save();
      } else {
        // Create new user
        user = await User.create({
          name,
          email,
          firebaseId,
          gender: 'male', // Default, can be updated in settings
          persona: 'loving_girl'
        });
      }
    }

    // Send login alert (Email)
    // Avoid spamming - maybe only once per session or day
    sendLoginAlert(email, name);

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile (gender/persona)
// @route   PUT /api/auth/profile
exports.updateProfile = async (req, res) => {
  try {
    const { gender, persona } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id, 
      { gender, persona }, 
      { new: true }
    );
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
