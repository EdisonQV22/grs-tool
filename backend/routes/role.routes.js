'use strict'
const express = require('express');
const router = express.Router();
const ValidateAuth = require('../middlewares/validateToken');
const RoleController = require('../controllers/userRole.controller');

//Rutas
//CREAR UN NUEVO ROL EN UN PROYECTO
router.post('/create/:projectId', ValidateAuth.authRequired, RoleController.createRole);
//OBTENER ROL POR SLUG
router.get('/:slug', ValidateAuth.authRequired, RoleController.getRole);
//OBTENER  ROLES POR ID DE UN PROYECTO
router.get('/all/:projectId', ValidateAuth.authRequired, RoleController.getRoles);
//ACTUALIZAR ROL DE UN PROYECTO
router.put('/update/:id', ValidateAuth.authRequired, RoleController.updateRole);
//DAR DE BAJA UN ROL DE UN PROYECTO
router.delete('/delete/:id', ValidateAuth.authRequired, RoleController.deleteRole);


module.exports = router;
