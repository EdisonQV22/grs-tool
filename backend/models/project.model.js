const mongoose = require('mongoose');
const Schema = mongoose.Schema;

var actorSchema = new Schema({
    name: {type: String, required: true},
    description: {type: String, required: true}
})
var projectSchema = new mongoose.Schema({
    nameProject: {type:String,required:true},
    objGeneral: {type:String},
    objSpecific: {type:String},
    created: {type:Date},
    endDate: {type:Date},
    user : {type: mongoose.Schema.Types.ObjectId, ref: 'User', required:true},
    actors: [actorSchema],
    projectRoles: [{
        type: Schema.Types.ObjectId,
        ref: 'ProjectRole'
      }],
    requirements: [{type: mongoose.Schema.Types.ObjectId, ref: 'Requirement'}],
    active: {type: Boolean, default:true },
    perspective: {type: String},  // Descripción general del proyecto
    functions: [{type: String}],  // Lista de funciones
    limitations: [{type: String}] // Lista restricciones del proyecto
});

projectSchema.methods.joiValidate = (obj)=>{
    const joi= require('joi');
    let actorSchema = joi.object({
        name: joi.string().required(),
        description: joi.string().allow('').required()
    });
    let schema=joi.object({
        nameProject: joi.string().required(),
        objGeneral: joi.string().allow('').required(),
        objSpecific: joi.string().allow('').required(),
        created: joi.date(),
        endDate: joi.date(),
        user: joi.string().required(),
        actors: joi.array().items(actorSchema),
        requirements: joi.array().items(joi.string().regex(/^[0-9a-fA-F]{24}$/))
    });
    return schema.validate(obj);
}
module.exports = mongoose.model('Project', projectSchema);