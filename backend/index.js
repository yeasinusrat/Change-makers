const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// 1. MIDDLEWARE
app.use(cors()); 
app.use(express.json());

// 2. ROUTE IMPORTS
const projectRoutes = require('./routes/projectRoutes');
const authRoutes = require('./routes/authRoutes'); // 👈 ADD THIS LINE

// 3. ROUTE MOUNTING
app.use('/api/projects', projectRoutes);
app.use('/api/auth', authRoutes); // 👈 ADD THIS LINE (Creates /api/auth/signup and /api/auth/login)

// Base landing route
app.get('/', (req, res) => {
    res.send("Change Makers Cloud API Gateway is Live! 🚀");
});

// 4. DATABASE CONNECTION CONFIGURATION
const mongoURI = "mongodb://127.0.0.1:27017/change_makers_db";

mongoose.connect(mongoURI)
    .then(() => {
        console.log("🎉 Successfully connected to MongoDB Database!");
    })
    .catch((err) => {
        console.error("❌ MongoDB connection error:", err.message);
    });

// 5. SERVER INITIALIZATION
app.listen(PORT, () => {
    console.log(`🚀 Server is happily listening on port ${PORT}`);
});