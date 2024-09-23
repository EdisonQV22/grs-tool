const express = require('express');
const router = express.Router();
const ValidateAuth = require('../middlewares/validateToken');
const ProjectRoleController = require('../controllers/projectRole.controller');

//RUTAS PARA ROLES DEL PROYECTO
// router.post('/create/project/:id', ValidateAuth.authRequired, ProjectRoleController.createRole); //Crear nuevo rol de proyecto
router.post('/create/project/:projectId', ValidateAuth.authRequired, ProjectRoleController.createProjectRoles); //Crear nuevo rol de proyecto
router.get('/all/:projectId', ValidateAuth.authRequired, ProjectRoleController.getAllRoles); //Obtener todos los roles de proyecto
router.get('/:roleId', ValidateAuth.authRequired, ProjectRoleController.getRoleById); //Obtener un rol de proyecto por id

module.exports= router;