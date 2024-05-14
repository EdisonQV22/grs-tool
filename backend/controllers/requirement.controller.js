const Requirement = require('../models/requirement.model');
const RequirementController = {};

//Method to get all requirements of the project
RequirementController.getRequirements = async (req, res) => {
    try {
        let requirements = await Requirement.find();
        res.status(200).json(requirements);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener requisitos'
        });
    }
};
//Method to get a requirement by id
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
//Method to create a new requirement
RequirementController.createRequirement = async (req, res) => {
    try {
        const {name, description, priority, state, projectId} = req.body;
        const requirement = new Requirement({
            name,
            description,
            priority,
            state,
            projectId
        });
        await requirement.save();
        res.status(201).json({
            message: 'Requisito creado con éxito'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al crear requisito'
        });
    }
};
//Method to update a requirement
RequirementController.updateRequirement = async (req, res) => {
    const { id } = req.params;
    const requirement = {
        requirementName: req.body.requirementName,
        description: req.body.description,
        priority: req.body.priority,
        state: req.body.state,
        projectId: req.body.projectId
    };
    await Requirement.findByIdAndUpdate(id, { $set: requirement }, { new: true });
    res.json({
        'status': 'Requisito actualizado '
    });
}   
//Method to delete a requirement
RequirementController.deleteRequirement = async (req, res) => {
    const requirementDelete = await Requirement.findByIdAndDelete(req.params.id);
    if (!requirementDelete) {
        return res.status(404).json({
            'error': 'Requisito no encontrado'
        });
    } else {
        res.sendStatus(204);
    }
}
module.exports = RequirementController;