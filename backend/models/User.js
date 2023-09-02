const moongose = require('mongoose');
const userSchema = new moongose.Schema({
    nombres: String,
    apellidos: String,
    correo: String,
    clave: String,});

module.exports = moongose.model('User', userSchema);