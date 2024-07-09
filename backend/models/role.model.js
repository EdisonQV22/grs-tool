'use strict'
const mongoose = require('mongoose');
const {Schema} = mongoose;
const joi = require('joi');

const roleSchema = new Schema({
    name: {type:String,required:true},
    active: {type:Boolean, required:true, default:true},
    permissions: [{ type: Number, required: true }],
    slug: {type:String},
    project: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Project'
    },
}, {timestamps: {createdAt: 'created_at', updatedAt: 'updated_at'}});

//Validación
roleSchema.methods.joiValidate = (obj)=>{
    const schema=joi.object({
        name: joi.string().required(),
        active: joi.boolean().default(true),
        permissions: joi.array(),
        slug: joi.string(),
        project: joi.string()
    });
    return schema.validate(obj);
}

module.exports = mongoose.model('Role', roleSchema);