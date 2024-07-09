'use strict'
const mongoose = require('mongoose')
const {Schema} = mongoose;
const joi = require('joi');

var memberSchema = new Schema({
    active: {type:Boolean, required:true, default:false},
    removed: {type:Boolean, default:false},
    reason: {type: String},
    user: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required: true 
    },
    role: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Role',
        required: true
    },
    project: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Project',
        required: true
    },
}, {timestamps: {createdAt: 'created_at', updatedAt: 'updated_at'}});

collaboratorSchema.methods.joiValidate = (obj) =>{
    let schema = joi.object({
        active: joi.boolean().default(true),
        removed: joi.boolean().default(false),
        reason: joi.string(),
        user: joi.string().required(),
        role: joi.string().required(),
        project: joi.string().required(),
    });
    return schema.validate(obj);
}

module.exports = mongoose.model('Member', memberSchema);