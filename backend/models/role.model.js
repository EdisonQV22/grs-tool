const moongose = require('mongoose');
const Schema = moongose.Schema;

var roleSchema = new Schema({
    roleName: {type:String,required:true},
    permissions: [{ type: Number, required: true }],
    project: {
        type:moongose.Schema.Types.ObjectId,
        ref:'Project'
    },
});

roleSchema.methods.joiValidate = (obj)=>{
    const joi= require('joi');
    let schema=joi.object({
        roleName: joi.string().required(),
        permissions: joi.array(),
        project: joi.string()
    });
    return schema.validate(obj);
}

module.exports = moongose.model('Role', roleSchema);