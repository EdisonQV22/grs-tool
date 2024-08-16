const express = require('express');
const router = express.Router();
const ValidateAuth = require('../middlewares/validateToken');
const ProjectController = require('../controllers/project.controller');

//Rutas para proyectos
router.get('/all', ValidateAuth.authRequired, ProjectController.getProjects); //Obtener todos los proyectos para el administrador
router.get('/user', ValidateAuth.authRequired, ProjectController.getProjectsByUser); //Obtener todos los proyectos de un usuario
router.get('/:id', ValidateAuth.authRequired, ProjectController.getProject); //Obtener un proyecto por id
router.post('/create', ValidateAuth.authRequired, ProjectController.createProject); //Crear un proyecto
router.put('/update/:id', ValidateAuth.authRequired, ProjectController.updateProject); //Actualizar un proyecto
router.delete('/delete/:id', ValidateAuth.authRequired, ProjectController.deleteProject); //Eliminar un proyecto (desactivar)
router.get('/user/:userID/requirements', ValidateAuth.authRequired,ProjectController.getAllRequirementsOfUser); //Obtener todos los requisitos de los proyectos del usuario
router.get('/:projectId/requirements', ValidateAuth.authRequired, ProjectController.getAllProjectData); //Obtener todos los requisitos de un proyecto
//Rutas para actores
router.post('/:id/create-actor', ValidateAuth.authRequired, ProjectController.createActor); //Crear actor
router.get('/:id/all-actors', ValidateAuth.authRequired, ProjectController.getActors);//Obtener todos los actores de un proyecto
router.put('/:projectId/update-actor/:actorId', ValidateAuth.authRequired, ProjectController.updateActor); //Actualizar información de un actor
router.delete('/:projectId/delete-actor/:actorId', ValidateAuth.authRequired, ProjectController.deleteActor); //Eliminar un actor de un proyecto

module.exports = router;
