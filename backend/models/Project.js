const moongose = require('mongoose');
const projectSchema = new moongose.Schema({
    projectName: String,
    description: String,
    owner: String,
    type: String,
    created: Date,
    endDate: Date,
    projectID: String,
});

module.exports = moongose.model('Project', projectSchema);