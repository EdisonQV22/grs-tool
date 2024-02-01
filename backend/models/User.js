'use strict'

const moongose = require('mongoose');
const userSchema = new moongose.Schema({
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    email: { type: String, required: true},
    password: String,
    email: String,
    phone: String,
    userID: String,
    });

module.exports = moongose.model('User', userSchema);