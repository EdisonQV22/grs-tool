const ProjectRole = require("../models/projectRole.model");
const Project = require("../models/project.model");

const ProjectRoleController = {};

//Crear nuevo rol de proyecto, recibe un id de proyecto
ProjectRoleController.createRole = async (req, res) => {
  try {
    const { name, description, projectId } = req.body;
    const existingRole = await Project.findOne({ name, projectId });
    if (existingRole) {
      return res.status(400).json({ message: "El rol de proyecto ya existe" });
    }
    const newRole = new ProjectRole({ name, description, projectId });
    await newRole.save();
  } catch (error) {
    res.status(500).json({ message: "Error al crear rol de proyecto", error });
  }
};
//Crear nuevo rol de proyecto V2
const mongoose = require('mongoose');
ProjectRoleController.createProjectRoles = async (req, res) => {
  const { projectId } = req.params;
  const { roles } = req.body;

  if (!Array.isArray(roles)) {
    return res.status(400).json({ success: false, message: "Roles debe ser un array" });
  }

  try {
    // Validar projectID
    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({ success: false, message: "ID de proyecto inválido" });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: "Proyecto no encontrado" });
    }

    // Obtener roles existentes en el proyecto
    const existingRoles = await ProjectRole.find({ projectId }).exec();
    const existingRoleNames = existingRoles.map(role => role.name);

    // Filtrar roles que no existen en el proyecto
    const rolesToCreate = roles.filter(role => !existingRoleNames.includes(role.name));

    if (rolesToCreate.length > 0) {
      const newRoles = rolesToCreate.map(role => ({
        name: role.name,
        description: role.description,
        projectId: projectId,
      }));

      try {
        const createdRoles = await ProjectRole.insertMany(newRoles);

        // Actualizar el proyecto con los nuevos roles
        project.projectRoles = project.projectRoles.concat(createdRoles.map(role => role._id));
        await project.save();
      } catch (insertError) {
        if (insertError.code === 11000) {
          return res.status(400).json({
            success: false,
            message: "Uno o más roles ya existen para este proyecto.",
          });
        }
        throw insertError;
      }
    }

    const allRoles = await ProjectRole.find({ projectId }).exec();
    return res.status(200).json({
      success: true,
      message: "Roles de proyecto actualizados con éxito",
      roles: allRoles,
    });
  } catch (error) {
    console.error("Error: ", error);
    return res.status(500).json({
      success: false,
      message: "Error al crear roles de proyecto",
      error,
    });
  }
};


//Obtener todos los roles del proyecto, recibe un id de proyecto
ProjectRoleController.getAllRoles = async (req, res) => {
  try {
    const roles = await ProjectRole.find({ projectId: req.params.projectId });
    if (roles.length === 0) {
      return res.status(404).json({ message: "No se encontraron roles para el proyecto" });
    }
    res.json(roles);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener roles de proyecto", error });
  }
};

ProjectRoleController.getRoleById = async (req, res) => {
  try {
    const { roleId } = req.params;
    const role = await ProjectRole.findById(roleId);
    if (!role) {
      return res.status(404).json({ message: "Rol no encontrado" });
    }
    res.json(role);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el rol de proyecto", error });
  }
};
module.exports = ProjectRoleController;
