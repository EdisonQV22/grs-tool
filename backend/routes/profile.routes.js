const express =require('express');
const router =express.Router();
const ValidateAuth = require('../middlewares/validateToken');
const ProfileController = require('../controllers/profile.controller');

//RUTAS 

//Enviar un correo electrónico 
router.get('/test-email/:id', ProfileController.testEmail);//Probar envio de correo
router.put('/update-password/', ValidateAuth.authRequired, ProfileController.updatePassword); //Generar nueva contraseña - inicio de sesión
router.post('/recovery-password/', ProfileController.forgotPassword); //Generar nueva contraseña - SIN inicio de sesión
// router.put('/update/:id', ValidateAuth.authRequired, ProfileController.updateProfile); //Actualizar perfil de usuario
router.put('/update/', ValidateAuth.authRequired, ProfileController.updateProfile); //Actualizar perfil de usuario V2
router.get('/check-password-change-limit', ValidateAuth.authRequired, ProfileController.checkPasswordChangeLimit);//Verificar limite de cambios de contraseña generados

module.exports= router;