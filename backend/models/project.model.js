const moongose = require('mongoose');
var projectSchema = new moongose.Schema({
    projectName: {type:String,required:true},
    objGeneral: {type:String},
    objSpecific: {type:String},
    created: {type:Date},
    endDate: {type:Date},
    projectID: String,
});

projectSchema.methods.joiValidate = (obj)=>{
    const joi= require('joi');
    let schema=joi.object({
        projectName: joi.string().required(),
        objGeneral: joi.string().allow(''),
        objSpecific: joi.string().allow(''),
        created: joi.date(),
        endDate: joi.date(),
        projectID: joi.string()
    });
    return schema.validate(obj);
}
module.exports = moongose.model('Project', projectSchema);