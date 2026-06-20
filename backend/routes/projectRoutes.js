const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

// Helper function to safely fallback if a controller function is missing or spelled wrong
const safeRoute = (methodName) => {
    if (!projectController || typeof projectController[methodName] !== 'function') {
        console.warn(`⚠️  WARNING: projectController.${methodName} is missing or not exported correctly!`);
        return (req, res) => {
            res.status(500).json({ 
                success: false, 
                message: `The controller function '${methodName}' is missing on the server backend.` 
            });
        };
    }
    return projectController[methodName];
};

// =============================================
// SPRINT 1: USER AUTHENTICATION
// =============================================
router.post('/auth/signup', safeRoute('registerUser'));
router.post('/auth/login', safeRoute('loginUser'));

// =============================================
// SPRINT 2: EVENT MANAGEMENT
// =============================================
router.get('/events', safeRoute('getAllEvents'));
router.post('/events/create', safeRoute('createEvent'));

// =============================================
// SPRINT 3: VOLUNTEER PARTICIPATION
// =============================================
router.post('/events/join', safeRoute('joinEvent'));
router.post('/events/cancel', safeRoute('cancelParticipation'));
router.get('/events/joined/:userId', safeRoute('getJoinedEvents'));

// =============================================
// SPRINT 4: DONATION MODULE
// =============================================
router.post('/donations/pay', safeRoute('makeDonation'));
router.get('/donations/history/:userId', safeRoute('getDonationHistory'));

module.exports = router;