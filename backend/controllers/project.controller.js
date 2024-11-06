const Project = require('../models/project.model');
const ProjectRole = require('../models/projectRole.model');
const Requirement = require('../models/requirement.model');
const {initializeCounter} = require('../models/requirement.model');
const ProjectController = {};

//Metodo para obtener todos los proyectos - admin
ProjectController.getProjects = async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);    
    } catch (error) {
        res.status(500).json({
            message:'Error al obtener proyectos'
        })
    }
    
};

//Metodo para obtener todos los proyectos del usuario
ProjectController.getProjectsByUser = async (req, res) => {
    try {
        const projects = await Project.find({ user: req.user.id }).populate('requirements').lean();
        res.json(projects);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener proyectos del usuario'
        });
    }
};

//Metodo para obtener un proyecto por su ID
ProjectController.getProject = async (req, res) => {
    try {
        console.log('ID del proyecto:', req.params.id);
        const project = await Project.findById(req.params.id).populate('requirements');
        if (!project) {
            return res.status(404).json({
                'error': 'Proyecto no encontrado por ID'
            });
        } else {
            return res.json(project);
        }
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener el proyecto por ID'
        });
    }
};

//Crear roles de proyecto
const allowedRoles = ['Validador', 'Analista de negocios', 'Gerente de proyecto'];
// Función para crear roles predeterminados
const createDefaultProjectRoles = async (projectId) => {
  try {
    const defaultRoles = allowedRoles.map(role => ({
      name: role,
      description: '',
      projectId: projectId
    }));

    const createdRoles = await ProjectRole.insertMany(defaultRoles);
    return createdRoles;
  } catch (error) {
    throw new Error('Error al crear roles predeterminados: ' + error.message);
  }
};
//Metodo para crear un nuevo proyecto
ProjectController.createProject = async (req, res) => {
    try {
        const { nameProject, objGeneral, objSpecific, created, endDate, actors, requirements, perspective, functions, limitations } = req.body;
        const project = new Project({
            nameProject,
            objGeneral,
            objSpecific,
            created,
            endDate,
            user: req.user.id,
            actors: actors || [],
            requirements: requirements || [],
            perspective: perspective || '',   
            functions: functions || [],
            limitations: limitations || [] 
        });
        const savedProject = await project.save();
        //Crear roles predeterminados para el proyecto
        await initializeCounter(project._id, 'Functional');
        await initializeCounter(project._id, 'NonFunctional');
        await createDefaultProjectRoles(savedProject._id);
        const populatedProject = await Project.findById(savedProject._id).populate({
            path: 'projectRoles',
            model: 'ProjectRole'
        }).exec();
        res.json({
            status: 'Project saved',
            project: populatedProject
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al crear el proyecto'
        });
        console.log('error al crear proyecto:', error);
    }
    
};

//Obtener un proyecto con sus roles de proyecto
ProjectController.getProjectWithRoles = async (req, res) => {
    try {
      const { projectId } = req.params;
      const project = await Project.findById(projectId).populate('projectRoles').exec();
  
      if (!project) {
        return res.status(404).json({ message: 'Proyecto no encontrado' });
      }
  
      // Obtener los roles del proyecto
      const projectRoles = await ProjectRole.find({ projectId: projectId });
  
      res.status(200).json({ 
        project,
        projectRoles
      });
    } catch (error) {
      res.status(500).json({ message: 'Error al obtener el proyecto', error });
      console.log('Error al obtener el proyecto:', error);
    }
  };

//Metodo para actualizar un proyecto
ProjectController.updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { nameProject, objGeneral, objSpecific, created, endDate, actors, requirements, perspective, functions, limitations } = req.body;
        const project = {
            nameProject,
            objGeneral,
            objSpecific,
            created,
            endDate,
            user: req.user.id,
            actors: actors || [],
            requirements: requirements || [],
            perspective: perspective || '',
            functions: functions || [],
            limitations: limitations || []
        };
        const updatedProject = await Project.findByIdAndUpdate(id, { $set: project }, { new: true }).populate('requirements');
        res.json({
            'status': 'Project updated',
            'project': updatedProject
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar el proyecto'
        });
    }
};
//Metodo para dar de baja un proyecto
ProjectController.deleteProject = async (req, res) => {
    try {
        const { id } = req.params;
        const project = await Project.findByIdAndUpdate(id, { $set: { active: false } }, { new: true });
        if (!project) {
            return res.status(404).json({
                'error': 'Proyecto no encontrado'
            });
        }
        res.json({
            'status': 'Project deactivated'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al desactivar el proyecto'
        });
    }
}

//Obtener los requisitos de todos los proyectos de un usuario
ProjectController.getAllRequirementsOfUser = async (req, res) => {
    try {
        const userId = req.params.userId;
        console.log('ESTOY AQUI EN GETALLREQUIREMENTSOFUSER');
        const projects = await Project.find({ user: userId, active: true }).select('_id');

        if (!projects.length) {
            return res.status(404).json({
                message: 'No se encontraron proyectos para este usuario'
            });
        }
        const projectIds = projects.map(project => project._id);
        const requirements = await Requirement.find({ project: { $in: projectIds } });
        console.log('Requisitos:', requirements);
        res.status(200).json(requirements);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener requisitos de los proyectos del usuario'
        });
    }
};


//METODOS PARA CRUD DE ACTORES
//CREAR ACTOR
ProjectController.createActor = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;
        const project = await Project.findById(id);
        if (!project || !project.active) {
            return res.status(404).json({
                'error': 'Proyecto no encontrado'
            });
        }
        project.actors.push({ name, description });
        await project.save();
        res.status(201).json({
            'status': 'Actor added',
            'project': project
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al agregar actor'
        });
    }
};
//Obtener todos los actores de un proyecto
ProjectController.getActors = async (req, res) => {
    try {
        const { id } = req.params;
        const project = await Project.findById(id);
        if (!project || !project.active) {
            return res.status(404).json({
                'error': 'Proyecto no encontrado'
            });
        }
        res.json(project.actors);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener actores'
        });
    }
};
//Actualizar información de un actor
ProjectController.updateActor = async (req, res) => {
    try {
        const { projectId, actorId } = req.params;
        const { name, description } = req.body;
        const project = await Project.findById(projectId);
        if (!project || !project.active) {
            return res.status(404).json({
                'error': 'Proyecto no encontrado'
            });
        }
        const actor = project.actors.id(actorId);
        if (!actor) {
            return res.status(404).json({
                'error': 'Actor no encontrado'
            });
        }
        actor.name = name;
        actor.description = description;
        await project.save();
        res.json({
            'status': 'Actor updated',
            'project': project
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar actor'
        });
    }
};

//Metodo para eliminar un actor
ProjectController.deleteActor = async (req, res) => {
    try {
        const { projectId, actorId } = req.params;
        const project = await Project.findById(projectId);
        if (!project || !project.active) {
            return res.status(404).json({ 'error': 'Proyecto no encontrado o desactivado' });
        }
        const actor = project.actors.id(actorId);
        if (!actor) {
            return res.status(404).json({ 'error': 'Actor no encontrado' });
        }
        actor.deleteOne();  // Elimina el subdocumento del array
        await project.save();  // Guarda el proyecto para persistir los cambios
        res.json({ 'status': 'Actor eliminado', 'project': project });
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({ message: 'Error al eliminar actor: '});
    }
};

//Obtener todos los datos de un proyecto
ProjectController.getAllProjectData = async (req, res) => {
    try {
        const { projectId } = req.params;
        
        // Buscar el proyecto por ID y popular los requisitos
        const project = await Project.findById(projectId).populate('requirements');
        
        // Verificar si el proyecto existe
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        
        // Enviar respuesta con los datos del proyecto
        return res.status(200).json(project);
        
    } catch (error) {
        // Manejo de errores
        return res.status(500).json({ message: 'Error retrieving project data', error });
    }
};


module.exports = ProjectController;