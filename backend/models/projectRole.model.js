const mongoose = require('mongoose');
const allowedRoles = ['Validador', 'Analista de negocios', 'Gerente de proyecto'];
const ProjectRoleSchema = new mongoose.Schema({
    name: { type: String, required: true, enum:allowedRoles},
    description: {type:String},
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
      }
});

ProjectRoleSchema.index({ name: 1, projectId: 1 }, { unique: true });
const ProjectRole = mongoose.model('ProjectRole', ProjectRoleSchema);
module.exports = ProjectRole;
