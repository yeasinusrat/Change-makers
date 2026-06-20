const express = require('express');
const router = express.Router();

// Mock database check (Replace later with real MongoDB User Model queries if needed)
// 1. SIGNUP ROUTE (/api/auth/signup)
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        console.log(`📝 Registering new ${role}:`, name, email);
        
        // Success response
        return res.status(201).json({ 
            success: true, 
            message: "User registered successfully!" 
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
});

// 2. LOGIN ROUTE (/api/auth/login)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(`🔑 Login attempt for:`, email);

        // Success mockup response
        return res.status(200).json({ 
            success: true, 
            token: "mock-jwt-token-xyz123",
            user: { name: "Test User", email: email } 
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;