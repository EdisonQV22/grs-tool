const moongose = require('mongoose');
var projectSchema = new moongose.Schema({
    name: {type:String,required:true},
    objGeneral: {type:String},
    objSpecific: {type:String},
    created: {type:Date},
    endDate: {type:Date},
    user : {type: moongose.Schema.Types.ObjectId, ref: 'User'}
});

projectSchema.methods.joiValidate = (obj)=>{
    const joi= require('joi');
    let schema=joi.object({
        name: joi.string().required(),
        objGeneral: joi.string().allow(''),
        objSpecific: joi.string().allow(''),
        created: joi.date(),
        endDate: joi.date(),
        user: joi.string().required()
    });
    return schema.validate(obj);
}
module.exports = moongose.model('Project', projectSchema);