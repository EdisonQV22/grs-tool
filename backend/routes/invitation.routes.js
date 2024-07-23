const express = require('express');
const router = express.Router();
const ValidateAuth = require('../middlewares/validateToken');
const invitationController = require('../controllers/invitation.controller');

// Ruta para aceptar invitación con token
router.get('/accept-invitation/:token', ValidateAuth.authRequired, invitationController.acceptInvitation);

module.exports = router;
