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
    userRole: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'UserRole',
        required: true
    },
    projectRole: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'ProjectRole',
        required: true
    },
    project: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Project',
        required: true
    },
}, {timestamps: {createdAt: 'created_at', updatedAt: 'updated_at'}});


module.exports = mongoose.model('Member', memberSchema);