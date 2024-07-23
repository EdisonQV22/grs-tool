const mongoose = require('mongoose');

const ProjectRoleSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    description: {type:String}
});

const ProjectRole = mongoose.model('ProjectRole', ProjectRoleSchema);

module.exports = ProjectRole;
