const admin = require('../config/firebaseAdmin');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      
      // Verify Firebase Token
      const decodedToken = await admin.auth().verifyIdToken(token);
      
      // Find user in MongoDB by firebaseId
      req.user = await User.findOne({ firebaseId: decodedToken.uid });
      
      if (!req.user && req.path !== '/sync') {
         return res.status(401).json({ message: 'User not synced with database' });
      }
      
      next();
    } catch (error) {
      console.error('Auth Error:', error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = { protect };
