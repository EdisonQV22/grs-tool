const {Requirement, FunctionalRequirement, NonFunctionalRequirement} = require('../models/requirement.model');
const Project = require('../models/project.model');
const RequirementController = {};

//Metodo para obtener todos los requisitos de un proyecto
RequirementController.getRequirements = async (req, res) => {
    try {
        const{projectID} =req.params;
        const requirements = await Requirement.find({project: projectID}).populate('Project');
        if (!requirements) {
            return res.status(404).json({ message: 'No se encontraron requisitos para este proyecto.' });
        }
        res.status(200).json(requirements);
    } catch (error) {
        console.log('Error: ',error);
        res.status(500).json({
            message: 'Error al obtener requisitos'
        });
    }
};
//Obtener requisitos ACTIVOS
RequirementController.getActiveRequirements = async (req, res) => {
    try {
        const{projectID} =req.params;
        const requirements = await Requirement.find({ project: projectID, active: true }).populate('project');
        if (!requirements) {
            return res.status(404).json({ message: 'No se encontraron requisitos para este proyecto.' });
        }
        res.status(200).json(requirements);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener requisitos'
        });
    }
};

//Metodo para obtener un requisito por id
RequirementController.getRequirement = async (req, res) => {
    try {
        let requirement = await Requirement.findById(req.params.id);
        if (!requirement) {
            return res.status(404).json({
                message: 'Requisito no encontrado'
            });
        }
        res.status(200).json(requirement);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener requisito'
        });
    }
};

//Metodo para crear un nuevo requisito
RequirementController.createRequirement = async (req, res) => {
    try {
        const { name, description, priority, state, projectId, type, elicitationTechnique, actors, qualityAttribute } = req.body;
        const project = await Project.findById(projectId);
        if (!project) {
            return res.status(404).json({
                message: 'Proyecto no encontrado'
            });
        }
        let requirement;
        if (type === 'Functional') {
            requirement = new FunctionalRequirement({
                name,
                description,
                priority,
                state,
                projectId:project,
                elicitationTechnique,
                actors
            });
        } else if (type === 'NonFunctional') {
            requirement = new NonFunctionalRequirement({
                name,
                description,
                priority,
                state,
                projectId:project,
                qualityAttribute
            });
        } else {
            return res.status(400).json({
                message: 'Tipo de requisito inválido'
            });
        }

        await requirement.save();
        project.requirements.push(requirement._id);
        await project.save();
        res.status(201).json({
            message: 'Requisito creado con éxito'
        });
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({
            message: 'Error al crear requisito'
        });
    }
};
//Metodo para actualizar un requisito
RequirementController.updateRequirement = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        // Eliminar el campo `project` de los datos de actualización si está presente
        if (updateData.projectId) {
            delete updateData.projectId;
        }
        let updatedRequirement;
        const requirement = await Requirement.findById(id);
        if (!requirement) {
            return res.status(404).json({
                message: 'Requisito no encontrado'
            });
        }
        if (requirement.type === 'Functional') {
            updatedRequirement = await FunctionalRequirement.findByIdAndUpdate(id, { $set: updateData }, { new: true });
        } else if (requirement.type === 'NonFunctional') {
            updatedRequirement = await NonFunctionalRequirement.findByIdAndUpdate(id, { $set: updateData }, { new: true });
        } else {
            return res.status(400).json({
                message: 'Tipo de requisito inválido'
            });
        }
        res.status(200).json({
            message: 'Requisito actualizado con éxito',
            updatedRequirement
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar requisito'
        });
    }
};

//Metodo para eliminar un requisito de un proyecto
RequirementController.deleteRequirement = async (req, res) => {
    try {
        const requirement = await Requirement.findById(req.params.id);
        if (!requirement) {
            return res.status(404).json({
                message: 'Requisito no encontrado'
            });
        }
        await requirement.remove(); // Usar remove para disparar hooks

        // Actualizar el proyecto para eliminar la referencia al requisito
        await Project.findByIdAndUpdate(requirement.projectId, {
            $pull: { requirements: requirement._id }
        });
        res.sendStatus(204);
    } catch (error) {
        res.status(500).json({
            message: 'Error al eliminar requisito',
            error: error.message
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
                message: 'Requisito no encontrado'
            });
        }
        requirement.active = false;
        await requirement.save();
        await Project.findByIdAndUpdate(requirement.projectId, {
            $pull: { requirements: requirement._id }
        });

        res.status(200).json({
            message: 'Requisito desactivado con éxito'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al desactivar requisito'
        });
    }
}

module.exports = RequirementController;