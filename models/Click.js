const mongoose = require('mongoose');

const clickSchema = new mongoose.Schema({
    shortCode: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    ip: String,
    location: String,
    deviceType: String
});

module.exports = mongoose.model('Click', clickSchema);