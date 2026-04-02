const { verifyToken } = require('../utils/jwt');
const { MESSAGES } = require('../config/constants');

/**
 * Authentication middleware
 */
const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: MESSAGES.INVALID_TOKEN,
      });
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: MESSAGES.INVALID_TOKEN,
      });
    }

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: MESSAGES.UNAUTHORIZED,
    });
  }
};

/**
 * Authorization middleware - check if user is admin
 */
const authorize = (requiredRole) => {
  return (req, res, next) => {
    if (req.user.role !== requiredRole) {
      return res.status(403).json({
        success: false,
        message: MESSAGES.FORBIDDEN,
      });
    }
    next();
  };
};

module.exports = {
  authenticate,
  authorize,
};
