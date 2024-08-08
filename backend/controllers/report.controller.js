const Project = require('../models/project.model');
const ReportController = {};
//Metodo para obtener un proyecto por su ID
ReportController.getAllReports = async (req, res) => {
  try {
      const project = await Project.findById(req.params.id).populate('requirements');
      if (!project) {
          return res.status(404).json({
              'error': 'Proyecto no encontrado'
          });
      } else {
          return res.json(project);
      }
  } catch (error) {
      res.status(500).json({
          message: 'Error al obtener el proyecto'
      });
  }
};

const getProjectData = async (projectId) => {
    // Reemplaza esto con la llamada real al controlador
    return await ProjectController.getProject(projectId);
    return 'Datos del proyecto...';
  };
  
  // Simulación de la llamada al controlador para obtener datos de los actores
  const getActors = async (projectId) => {
    // Reemplaza esto con la llamada real al controlador
    // return await ActorController.getActorsByProjectId(projectId);
    return ['Actor 1', 'Actor 2'];
  };
  
  // Simulación de la llamada al controlador para obtener requisitos funcionales
  const getFunctionalRequirements = async (projectId) => {
    // Reemplaza esto con la llamada real al controlador
    // return await RequirementController.getFunctionalRequirements(projectId);
    return ['Requisito Funcional 1', 'Requisito Funcional 2'];
  };
  
  // Simulación de la llamada al controlador para obtener requisitos no funcionales
  const getNonFunctionalRequirements = async (projectId) => {
    // Reemplaza esto con la llamada real al controlador
    // return await RequirementController.getNonFunctionalRequirements(projectId);
    return ['Requisito No Funcional 1', 'Requisito No Funcional 2'];
  };
  

  module.exports = ReportController;