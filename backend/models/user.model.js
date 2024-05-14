'use strict'

const moongose = require('mongoose');
var userSchema = new moongose.Schema({
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    email: { type: String, required: true, unique: true},
    password: {type:String, required: true},
    admin: { type: Boolean, default: false },
    },{
        timestamps: true
    
    });

userSchema.methods.joiValidate = (obj)=>{
    const joi= require('joi');
    let schema=joi.object({
        firstName: joi.string().required(),
        lastName: joi.string().required(),
        email: joi.string().email().required().regex(/^[a-z0-9._%+-]+\@(unl.edu.ec)$/),
        password: joi.string().required(),
        admin: joi.boolean().default(false)
    });
    return schema.validate(obj);
}

module.exports = moongose.model('User', userSchema);