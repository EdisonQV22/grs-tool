const mongoose = require('mongoose');

var RequirementSchema = new mongoose.Schema ({
    Name: {type:String, required:true},
    description: {type:String},
    priority: {type:String},
    state: {type:String},
    projectID: {type:String},
    created: {type:Date},
    endDate: {type:Date},
    requirementID: {type:String}
});

RequirementSchema.methods.joiValidate = (obj)=>{
    const joi= require('joi');
    let schema=joi.object({
        requirementName: joi.string().required(),
        description: joi.string(),
        priority: joi.string(),
        state: joi.string(),
        project: {type: moongose.Schema.Types.ObjectId, ref: 'Project'},
        created: joi.date(),
        endDate: joi.date(),
        requirementID: joi.string()
    });
    return schema.validate(obj);
}
module.exports = mongoose.model('Requirement', RequirementSchema);