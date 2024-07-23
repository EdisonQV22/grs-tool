const express = require('express');
const router = express.Router();
const ValidateAuth = require('../middlewares/validateToken');
const RequirementController = require('../controllers/requirement.controller');

//Rutas
router.get('/all-requirements/:id', ValidateAuth.authRequired, RequirementController.getRequirements); //Obtener todos los requerimientos de un proyecto
router.get('/:id', ValidateAuth.authRequired, RequirementController.getRequirement); //Obtener un requerimiento por su id
router.post('/create', ValidateAuth.authRequired, RequirementController.createRequirement); //Crear un requerimiento
router.put('/update/:id', ValidateAuth.authRequired, RequirementController.updateRequirement); //Actualizar un requerimiento
router.delete('/delete/:id', ValidateAuth.authRequired, RequirementController.deleteRequirement); //Eliminar un requerimiento



module.exports= router;