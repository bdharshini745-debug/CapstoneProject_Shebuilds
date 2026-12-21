const mongoose = require('mongoose');

const studySchema = new mongoose.Schema({
    
    
    subject: {
        type: String,
        required: true
    },

    topic: {
        type: String,
        required: true
    },

    studyDate: {
        type: Date,
        required: true
    },

    duration: {
        type: Number,
        required: true,
        min: 1
    },

    reminderTime: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ['Pending', 'Completed'],
        default: 'Pending'
    },
    email: {
        type: String,
        required: true
    }
}, { timestamps: true });

const Study = mongoose.model('Study', studySchema);

module.exports = Study;