const mongoose = require('mongoose');

const requirementVersionSchema = new mongoose.Schema({
    requirementId: { type: mongoose.Schema.Types.ObjectId, ref: 'Requirement', required: true },
    versionNumber: { type: Number, required: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
    observation: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RequirementVersion', requirementVersionSchema);
