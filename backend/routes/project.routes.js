const express = require('express');
const router = express.Router();
const Project = require('../models/project.model');
const ValidateAuth = require('../middlewares/validateToken');
const ProjectController = require('../controllers/project.controller');

//Rutas
router.get('/all', ValidateAuth.authRequired, ProjectController.getProjects); //Obtener todos los proyectos para el administrador
router.get('/user', ValidateAuth.authRequired, ProjectController.getProjectsByUser); //Obtener todos los proyectos de un usuario
router.get('/:id', ValidateAuth.authRequired, ProjectController.getProject); //Obtener un proyecto por id
router.post('/create', ValidateAuth.authRequired, ProjectController.createProject); //Crear un proyecto
router.delete('/delete/:id', ValidateAuth.authRequired, ProjectController.deleteProject); //Eliminar un proyecto
router.put('/update/:id', ValidateAuth.authRequired, ProjectController.updateProject); //Actualizar un proyecto

module.exports = router;
