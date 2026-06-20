const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    // --- SPRINT 1: USER AUTHENTICATION FIELDS ---
    fullName: { type: String, trim: true },
    email: { type: String, unique: true, sparse: true, lowercase: true },
    phone: { type: String },
    password: { type: String },
    role: { type: String, enum: ['User', 'Admin'], default: 'User' },
    
    // --- SPRINT 2 & 3: EVENT & VOLUNTEER FIELDS ---
    title: { type: String, trim: true },
    organization: { type: String, trim: true },
    location: { type: String },
    description: { type: String },
    slotsAvailable: { type: Number },
    duration: { type: String }, 
    category: { type: String, default: 'General' },
    enrolledVolunteers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Project' }],
    
    // --- SPRINT 4: DONATION MODULE FIELDS ---
    amountRaised: { type: Number, default: 0 },
    fundingGoal: { type: Number },
    donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' }, // For tracking transaction logs
    associatedCampaign: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
    donationAmount: { type: Number },
    
    // Updated type flag to distinguish a User, Event, or Donation entry record
    docType: { type: String, enum: ['user', 'event', 'donation'], required: true }, 
    
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', ProjectSchema);