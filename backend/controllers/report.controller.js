const ProjectController = require('../controllers/project.controller');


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
  