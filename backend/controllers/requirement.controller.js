const { Requirement, FunctionalRequirement, NonFunctionalRequirement} = require("../models/requirement.model");
const RequirementVersion = require("../models/requirementVersion.model");
const Project = require("../models/project.model");
const RequirementController = {};
const {initializeCounter} = require('../models/requirement.model');

//Metodo para obtener todos los requisitos de todos los proyectos de un usuario
RequirementController.getAllRequirementsOfUser = async (req, res) => {
  try {
    const { userID } = req.params;
    const projects = await Project.find({ user: userID }).populate(
      "requirements"
    );
    if (!projects) {
      return res
        .status(404)
        .json({ message: "No se encontraron proyectos para este usuario." });
    }
    let requirements = [];
    projects.forEach((project) => {
      requirements = requirements.concat(project.requirements);
    });
    res.status(200).json(requirements);
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener requisitos",
    });
  }
};
//Metodo para obtener todos los requisitos de un proyecto
RequirementController.getRequirements = async (req, res) => {
  try {
    const { projectId } = req.params;
    console.log("projectId", projectId);
    const requirements = await Requirement.find({ projectId }).populate(
      "Project"
    );
    if (!requirements) {
      return res
        .status(404)
        .json({ message: "No se encontraron requisitos para este proyecto." });
    }
    res.status(200).json(requirements);
  } catch (error) {
    console.log("Error: ", error);
    res.status(500).json({
      message: "Error al obtener requisitos",
    });
  }
};
//Obtener requisitos ACTIVOS
RequirementController.getActiveRequirements = async (req, res) => {
  try {
    const { projectId } = req.params;
    const requirements = await Requirement.find({
      project: projectId,
      active: true,
    }).populate("project");
    if (!requirements) {
      return res
        .status(404)
        .json({ message: "No se encontraron requisitos para este proyecto." });
    }
    res.status(200).json(requirements);
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener requisitos",
    });
  }
};

//Metodo para obtener un requisito por id
RequirementController.getRequirement = async (req, res) => {
  try {
    let requirement = await Requirement.findById(req.params.id);
    if (!requirement) {
      return res.status(404).json({
        message: "Requisito no encontrado",
      });
    }
    res.status(200).json(requirement);
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener requisito",
    });
  }
};

//Metodo para crear un nuevo requisito
// RequirementController.createRequirement = async (req, res) => {
//   try {
//     const {
//       name,
//       description,
//       priority,
//       state,
//       projectId,
//       type,
//       elicitationTechnique,
//       actors,
//       qualityAttribute,
//     } = req.body;
//     const project = await Project.findById(projectId);
//     if (!project) {
//       return res.status(404).json({
//         message: "Proyecto no encontrado",
//       });
//     }
//     let requirement;
//     if (type === "Functional") {
//       requirement = new FunctionalRequirement({
//         name,
//         description,
//         priority,
//         state,
//         projectId: project,
//         elicitationTechnique,
//         actors,
//       });
//     } else if (type === "NonFunctional") {
//       requirement = new NonFunctionalRequirement({
//         name,
//         description,
//         priority,
//         state,
//         projectId: project,
//         qualityAttribute,
//       });
//     } else {
//       return res.status(400).json({
//         message: "Tipo de requisito inválido",
//       });
//     }

//     await requirement.save();
//     project.requirements.push(requirement._id);
//     await project.save();
//     res.status(201).json({
//       message: "Requisito creado con éxito",
//     });
//   } catch (error) {
//     console.error("Error: ", error);
//     res.status(500).json({
//       message: "Error al crear requisito",
//     });
//   }
// };

//Crear requisito funcional-nofuncional con archivos
RequirementController.createRequirement = async (req, res) => {
    try {
      const {
        name,
        description,
        priority,
        state,
        projectId,
        type,
        elicitationTechnique,
        actors,
        qualityAttribute,
      } = req.body;
      const project = await Project.findById(projectId);
      if (!project) {
        return res.status(404).json({
          message: "Proyecto no encontrado",
        });
      }

      // const counter= await initializeCounter.findByIdAndUpdate(
      //   `${projectId}_${type === 'Functional' ? 'RF' : 'RNF'}`,
      //   { $inc: { sequence_value: 1 } },
      //   { new: true, upsert: true}
      // )

      // const requirementId = `${type === 'Functional' ? 'RF' : 'RNF'}${counter.sequence_value.toString().padStart(3, '0')}`;
      const projectID= project._id;
      console.log("projectId._id: ", project._id);
      await initializeCounter(projectID, type);

      let requirement;
      if (type === "Functional") {
        console.log("Archivos subidos: ", req.files);
        const documents = req.files.map(file =>{
          console.log("Archivo: ", file);
          return file.url;
        });
        console.log("Documentos asignados: ", documents);
        requirement = new FunctionalRequirement({
          name,
          description,
          priority,
          state,
          projectId: projectId,
          elicitationTechnique:{
            ...elicitationTechnique,
            documents},
          actors,          
        });
      } else if (type === "NonFunctional") {
        requirement = new NonFunctionalRequirement({
          name,
          description,
          priority,
          state,
          projectId: projectId,
          qualityAttribute
        });
      } else {
        return res.status(400).json({
          message: "Tipo de requisito inválido",
        });
      }
      await requirement.save();
      project.requirements.push(requirement._id);
      await project.save();
      res.status(201).json({
        message: "Requisito creado con éxito",
      });
    } catch (error) {
      console.error("Error: ", error);
      res.status(500).json({
        message: "Error al crear requisito",
      });
    }
  };
//Metodo para actualizar un requisito
RequirementController.updateRequirement = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    console.log("updateData:", updateData);
    const { observation } = req.body;
    console.log("observation:", observation);
    let updatedRequirement;
    const requirement = await Requirement.findById(id);

    if (!requirement) {
      return res.status(404).json({
        message: "Requisito no encontrado",
      });
    }
    // Crear una nueva versión del requisito antes de actualizar
    const newVersion = new RequirementVersion({
      requirementId: id,
      versionNumber: requirement.versionHistory.length + 1,
      data: requirement.toObject(), // Guardar todos los datos actuales del requisito
      observation: observation || "",
    });
    await newVersion.save();

    if (requirement.type === "Functional") {
      updatedRequirement = await FunctionalRequirement.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true }
      );
    } else if (requirement.type === "NonFunctional") {
      updatedRequirement = await NonFunctionalRequirement.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true }
      );
    } else {
      return res.status(400).json({
        message: "Tipo de requisito inválido",
      });
    }
    //Agregar la nueva versión a la lista de versiones del requisito
    updatedRequirement.versionHistory.push(newVersion._id);
    await updatedRequirement.save();
    res.status(200).json({
      message: "Requisito actualizado con éxito",
      updatedRequirement,
    });
  } catch (error) {
    console.log("error al actualizar requisito:", error);
    res.status(500).json({
      message: "Error al actualizar requisito",
    });
  }
};

//Metodo para eliminar un requisito de un proyecto
RequirementController.deleteRequirement = async (req, res) => {
  try {
    const requirement = await Requirement.findById(req.params.id);
    if (!requirement) {
      return res.status(404).json({
        message: "Requisito no encontrado",
      });
    }
    await requirement.remove(); // Usar remove para disparar hooks

    // Actualizar el proyecto para eliminar la referencia al requisito
    await Project.findByIdAndUpdate(requirement.projectId, {
      $pull: { requirements: requirement._id },
    });
    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({
      message: "Error al eliminar requisito",
      error: error.message,
    });
  }
};

//Obtener todas las versiones de un requisito
RequirementController.getRequirementVersions = async (req, res) => {
  try {
    const { id } = req.params;
    // Obtener el requisito
    const requirement = await Requirement.findById(id).populate(
      "versionHistory"
    );
    if (!requirement) {
      return res.status(404).json({
        message: "Requisito no encontrado",
      });
    }
    // Obtener la versión actual del requisito
    const currentVersion = await (requirement.type === "Functional"
      ? FunctionalRequirement.findById(id)
      : NonFunctionalRequirement.findById(id));
    // Incluir la versión actual en la lista de versiones
    const versions = requirement.versionHistory.map(async (versionId) => {
      return await RequirementVersion.findById(versionId);
    });
    // Asegurarse de que la versión actual sea la primera en la lista
    versions.unshift(currentVersion);
    // Esperar a que todas las versiones se resuelvan
    const resolvedVersions = await Promise.all(versions);
    res.status(200).json({
      message: "Versiones del requisito obtenidas con éxito",
      versions: resolvedVersions.map(version =>({
        ...version.toObject(),
        documents: versions.documents || []
      })),
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener versiones del requisito",
      error: error.message,
    });
  }
};
//Dar de baja un requisito en un proyecto
RequirementController.deactivateRequirement = async (req, res) => {
  try {
    const { id } = req.params;
    const requirement = await Requirement.findById(id);
    if (!requirement) {
      return res.status(404).json({
        message: "Requisito no encontrado",
      });
    }
    requirement.active = false;
    await requirement.save();
    await Project.findByIdAndUpdate(requirement.projectId, {
      $pull: { requirements: requirement._id },
    });

    res.status(200).json({
      message: "Requisito desactivado con éxito",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al desactivar requisito",
    });
  }
};

module.exports = RequirementController;
