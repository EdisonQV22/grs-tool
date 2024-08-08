const jwt = require('jsonwebtoken');
const Member = require('../models/member.model');
const User = require('../models/user.model');
const Project = require('../models/project.model');
const InvitationController = {};

// Método para aceptar la invitación
InvitationController.acceptInvitation = async (req, res) => {
  const { token } = req.params;

  try {
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
    const { userId, userRoleId, projectRoleId, projectId } = decoded;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Proyecto no encontrado' });
    }

    const existingMember = await Member.findOne({ user: userId, project: projectId });
    if (existingMember) {
      return res.status(400).send('Ya eres miembro de este proyecto');
    }

    const newMember = new Member({
      user: userId,
      userRole: userRoleId,
      projectRole: projectRoleId,
      project: projectId,
      invitationStatus: 'accepted',
    });

    await newMember.save();
    res.send('Invitación aceptada correctamente');
  } catch (error) {
    console.error('Error al procesar la invitación:', error);
    res.status(400).send('Error al procesar la invitación');
  }
};

// Método para rechazar la invitación
InvitationController.rejectInvitation = async (req, res) => {
  try {
    const { token } = req.params;
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);

    const { userId, projectRoleId, projectId } = decoded;

    const member = await Member.findOne({
      user: userId,
      project: projectId,
      projectRole: projectRoleId,
    });

    if (!member) {
      return res.status(404).json({ message: 'Invitación no encontrada' });
    }

    member.invitationStatus = 'rejected';
    await member.save();

    res.json({ message: 'Invitación rechazada correctamente' });
  } catch (error) {
    console.error('Error al rechazar la invitación:', error);
    res.status(500).json({ message: 'Error al rechazar la invitación', error });
  }
};

module.exports = InvitationController;