'use strict'
const mongoose = require('mongoose');
const {Schema} = mongoose;
const joi = require('joi');

const UserRoleSchema = new Schema({
    name: {type:String,required:true},
    active: {type:Boolean, required:true, default:true},
    permissions: [{ type: Number, required: true }],
    slug: {type:String},
}, {timestamps: {createdAt: 'created_at', updatedAt: 'updated_at'}});

//Middleware para asignar el slug
UserRoleSchema.pre('save', function(next) {
    if (this.isModified('name') || this.isNew) {
        this.slug = slugify(this.name, { lower: true, strict: true });
    }
    next();
});

const UserRole= mongoose.model('UserRole', UserRoleSchema);

module.exports = UserRole;