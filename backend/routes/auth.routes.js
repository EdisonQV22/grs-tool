const express = require('express');
const router = express.Router();
const Project = require('../models/project.model');
const AuthController= require('../controllers/auth.controller');
const ValidateAuth = require('../middlewares/validateToken');

//Rutas
router.post('/signup', AuthController.signUp);
router.post('/login', AuthController.login);   
router.post('/logout', AuthController.logout); 
router.get('/profile', ValidateAuth.authRequired, AuthController.profile);
router.post('/check-email', AuthController.checkEmailExists);
module.exports = router;
