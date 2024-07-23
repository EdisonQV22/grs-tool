const jwt = require('jsonwebtoken');
const Member = require('../models/member.model');
const User = require('../models/user.model');
const Project = require('../models/project.model');
const acceptInvitation = async (req, res) => {
  const { token } = req.params;

  try {
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);

    // Extraer userId y projectId del token decodificado
    const { userId, userRoleId, projectRoleId, projectId} = decoded;

    const user = await User.findById(userId);
    //Verificar si existe el usuario
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    const project = await Project.findById(projectId);
    //Verificar si existe el proyecto
    if (!project) {
      return res.status(404).json({ message: 'Proyecto no encontrado' });
    }
    const existingMember = await Member.findOne({ user: userId, project: projectId });
    //Verificar si ya es miembro del proyecto
    if (existingMember) {
      return res.status(400).send('Ya eres miembro de este proyecto');
    }
    const newMember = new Member({
      user: userId,
      userRole: userRoleId, 
      projectRole: projectRoleId,
      project: projectId
    });

    await newMember.save();

    res.send('Invitación aceptada correctamente');
  } catch (error) {
    console.error('Error al procesar la invitación:', error);
    res.status(400).send('Error al procesar la invitación');
  }
};

module.exports = { acceptInvitation };
