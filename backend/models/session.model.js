const moongose = require('mongoose');

const sessionSchema = new moongose.Schema({
    userID: {type: String, required: true},
    token: {type: String, required: true},
    createdAt: {type: Date, default: Date.now, expires: 3600}
});

module.exports = moongose.model('Session', sessionSchema);