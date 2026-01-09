// src/middleware/authMiddleware.js

const authMiddleware = (req, res, next) => {
    // Mock Authentication
    // In a real system, we would validate JWT or Session here.
    // For this assignment, we hardcode a logged-in user.

    req.user = {
        id: 'USER_001',
        name: 'Demo Trader',
        email: 'demo@bajajbroking.mock'
    };

    console.log(`[AUTH] Request by ${req.user.name}`);
    next();
};

module.exports = authMiddleware;
