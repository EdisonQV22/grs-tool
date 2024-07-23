const express = require('express');
const router = express.Router();
const ValidateAuth = require('../middlewares/validateToken');
const ProjectRoleController = require('../controllers/projectRole.controller');

//RUTAS PARA ROLES DEL PROYECTO
router.post('projectRoles', ValidateAuth.authRequired, ProjectRoleController.createRole); //Crear nuevo rol de proyecto
router.get('/all', ValidateAuth.authRequired, ProjectRoleController.getAllRoles); //Obtener todos los roles de proyecto


module.exports= router;