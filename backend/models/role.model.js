const moongose = require('mongoose');
const Schema = moongose.Schema;

var roleSchema = new Schema({
    roleName: {type:String,required:true},
    permissions: {type:Number, required:true},
    roleID: String,
});