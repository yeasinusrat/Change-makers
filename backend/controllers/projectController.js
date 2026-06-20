// Import your database models (Adjust paths if your file names differ)
const Project = require('../models/Project'); 
const User = require('../models/User'); // Assuming you have a separate User schema for Auth
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ==========================================
// SPRINT 1: USER AUTHENTICATION
// ==========================================

const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        
        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ success: false, message: 'User already exists' });

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user record
        user = new User({
            name,
            email,
            password: hashedPassword,
            role: role || 'volunteer'
        });

        await user.save();
        res.status(201).json({ success: true, message: 'Account registered successfully!' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Verify user exists
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ success: false, message: 'Invalid credentials' });

        // Match password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ success: false, message: 'Invalid credentials' });

        // Sign JWT Token (Using a fallback secret if your .env variable isn't configured)
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET || 'changemakers_fallback_secret', 
            { expiresIn: '1d' }
        );

        res.status(200).json({
            success: true,
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};


// ==========================================
// SPRINT 2: EVENT MANAGEMENT
// ==========================================

const getAllEvents = async (req, res) => {
    try {
        // Fetch documents matching your unified database architecture configuration
        const events = await Project.find({ docType: 'event' }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: events });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const createEvent = async (req, res) => {
    try {
        const { title, description, location, date, targetAmount, organization } = req.body;
        
        const newEvent = new Project({
            title,
            description,
            location,
            date,
            targetAmount: Number(targetAmount),
            amountRaised: 0,
            organization,
            docType: 'event',
            volunteers: []
        });

        await newEvent.save();
        res.status(201).json({ success: true, message: 'Campaign event published successfully!', data: newEvent });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};


// ==========================================
// SPRINT 3: VOLUNTEER PARTICIPATION
// ==========================================

const joinEvent = async (req, res) => {
    try {
        const { eventId, userId } = req.body;

        const campaign = await Project.findOne({ _id: eventId, docType: 'event' });
        if (!campaign) return res.status(404).json({ success: false, message: 'Campaign event not found.' });

        // Add user to volunteers tracker array if not already present
        if (!campaign.volunteers.includes(userId)) {
            campaign.volunteers.push(userId);
            await campaign.save();
        }

        res.status(200).json({ success: true, message: 'Successfully joined this mission!', data: campaign });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const cancelParticipation = async (req, res) => {
    try {
        const { eventId, userId } = req.body;

        const campaign = await Project.findOne({ _id: eventId, docType: 'event' });
        if (!campaign) return res.status(404).json({ success: false, message: 'Campaign event not found.' });

        // Remove user from the tracker array
        campaign.volunteers = campaign.volunteers.filter(id => id.toString() !== userId);
        await campaign.save();

        res.status(200).json({ success: true, message: 'Registration cancelled safely.', data: campaign });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const getJoinedEvents = async (req, res) => {
    try {
        const { userId } = req.params;
        // Search across the database for events containing the given userId
        const userMissions = await Project.find({ docType: 'event', volunteers: userId });
        res.status(200).json({ success: true, data: userMissions });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};


// ==========================================
// SPRINT 4: DONATION MODULE ACTIONS
// ==========================================

const makeDonation = async (req, res) => {
    try {
        const { campaignId, donorId, amount } = req.body;
        
        // Find the event/campaign being donated to
        const campaign = await Project.findOne({ _id: campaignId, docType: 'event' });
        if (!campaign) return res.status(404).json({ success: false, message: 'Target campaign not found.' });
        
        // Record the transaction document
        const donationRecord = new Project({
            donorId,
            associatedCampaign: campaignId,
            donationAmount: Number(amount),
            docType: 'donation'
        });
        await donationRecord.save();
        
        // Update total money raised in the campaign record
        campaign.amountRaised = (campaign.amountRaised || 0) + Number(amount);
        await campaign.save();
        
        res.status(201).json({ success: true, message: 'Thank you for your generous donation!', data: donationRecord });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const getDonationHistory = async (req, res) => {
    try {
        const { userId } = req.params;
        const history = await Project.find({ donorId: userId, docType: 'donation' })
                                     .populate('associatedCampaign', 'title organization')
                                     .sort({ createdAt: -1 });

        res.status(200).json({ success: true, data: history });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};


// ==========================================
// GLOBAL EXPORTS ALIGNMENT
// ==========================================
module.exports = {
    registerUser,
    loginUser,
    getAllEvents,
    createEvent,
    joinEvent,
    cancelParticipation,
    getJoinedEvents,
    makeDonation,
    getDonationHistory
};