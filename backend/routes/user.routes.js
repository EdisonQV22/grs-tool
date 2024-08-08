const express = require('express');
const router = express.Router();
const User = require('../models/user.model');
const ValidateAuth = require('../middlewares/validateToken');
const UserController = require('../controllers/user.controller');

//Rutas
router.get('/all', ValidateAuth.authRequired, UserController.getUsers); //Obtener todos los usuarios
//router.get('/:id', ValidateAuth.authRequired, UserController.getUser); //Obtener un usuario por id
router.get('/user-profile', ValidateAuth.authRequired, UserController.getProfile); //Obtener perfil de usuario
router.get('/search/:searchTerm', ValidateAuth.authRequired, UserController.searchUser); //Buscar un usuario por email
module.exports = router;
