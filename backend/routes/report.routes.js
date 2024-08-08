const express = require('express');
const router = express.Router();
const ValidateAuth = require('../middlewares/validateToken');
const ReportController = require('../controllers/report.controller');

router.get('/all-reports/:id', ValidateAuth.authRequired, ReportController.getAllReports); //Obtener todos los reportes de un proyecto

module.exports = router;