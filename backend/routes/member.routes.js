'use strict'
const express = require('express');
const router = express.Router();
const ValidateAuth = require('../middlewares/validateToken');
const MemberController = require('../controllers/member.controller');

//Rutas
//Añadir un colaborador al proyecto
router.post('/create/', ValidateAuth.authRequired, MemberController.addMember);
//Obtener invitaciones por proyecto
router.get('/invitations/:projectId', ValidateAuth.authRequired, MemberController.getInvitationsByProject);
//Rechazar invitación
router.post('/reject-invitation', ValidateAuth.authRequired, MemberController.rejectInvitation);

module.exports= router;