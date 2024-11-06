const express = require('express');
const router = express.Router();
const ValidateAuth = require('../middlewares/validateToken');
const RequirementController = require('../controllers/requirement.controller');
const multer = require('multer');
const MulterAzureStorage = require('multer-azure-blob-storage').MulterAzureStorage; // en caso que se quiera subir archivos a azure
const path = require('path');
//Configuracion de multer para subir archivos a azure
// const azureStorage = new MulterAzureStorage({
//     connectionString: process.env.AZURE_STORAGE_CONNECTION_STRING,
//     containerName: 'uploads',
//     blobPathResolver: (req, file, callback) => {
//       const blobPath = `${Date.now()}-${file.originalname}`;
//       callback(null, blobPath);
//     }
//   });
//const upload = multer({ storage: azureStorage });
//Configuracion de multer para subir archivos a local

const storage = multer.diskStorage({
    destination: path.join(__dirname, '../uploads'),
    filename: (req, file, cb) => {
        cb(null, new Date().getTime() + path.extname(file.originalname));
    }
});
const upload = multer({ storage});
//Rutas
router.get('/all-requirements/:projectId', ValidateAuth.authRequired, RequirementController.getRequirements); //Obtener todos los requerimientos de un proyecto
router.get('/all-requirements/user/:id', ValidateAuth.authRequired, RequirementController.getAllRequirementsOfUser); //Obtener todos los requerimientos de todos los proyectos de un usuario
router.get('/:id', ValidateAuth.authRequired, RequirementController.getRequirement); //Obtener un requerimiento por su id
router.post('/create', ValidateAuth.authRequired,upload.array('documents', 10), RequirementController.createRequirement); //Crear un requerimiento
// router.post('/create-nonfunctional', ValidateAuth.authRequired, RequirementController.createRequirement); //Crear un requerimiento no funcional
router.put('/update/:id', ValidateAuth.authRequired, RequirementController.updateRequirement); //Actualizar un requerimiento
router.get('/versions/:id', ValidateAuth.authRequired, RequirementController.getRequirementVersions); //Obtener todas las versiones de un requerimiento
router.delete('/delete/:id', ValidateAuth.authRequired, RequirementController.deleteRequirement); //Eliminar un requerimiento



module.exports= router;