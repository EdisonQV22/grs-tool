const Project = require('../models/project.model');
const ProjectController = {};

//Method to get all projects for Admin
ProjectController.getProjects = async (req, res) => {
    const projects = await Project.find();
    res.json(projects);
};
//Method to get all projects of User
ProjectController.getProjectsByUser = async (req, res) => {
    const projects = await Project.find({user: req.user.id});
    res.json(projects);
};

//Method to get a project by id
ProjectController.getProject = async (req, res) => {
    const project = await Project.findById(req.params.id);
    if (!project) {
        return res.status(404).json({
            'error': 'Proyecto no encontrado'
        });
    }else{
        return res.json(project);
    }
};
//Method to create a new project
ProjectController.createProject = async (req, res) => {
    const project = new Project({
        projectName: req.body.projectName,
        objGeneral: req.body.objGeneral,
        objSpecific: req.body.objSpecific,
        created: req.body.created,
        endDate: req.body.endDate,
        user: req.user.id
    });
    await project.save();
    res.json({
        'status': 'Project saved'
    });
};
//Method to update a project
ProjectController.updateProject = async (req, res) => {
    const { id } = req.params;
    const project = {
        projectName: req.body.projectName,
        objGeneral: req.body.objGeneral,
        objSpecific: req.body.objSpecific,
        created: req.body.created,
        endDate: req.body.endDate,
        projectID: req.body.projectID
    };
    await Project.findByIdAndUpdate(id, { $set: project }, { new: true });
    res.json({
        'status': 'Project updated'
    });
};
//Method to delete a project
ProjectController.deleteProject = async (req, res) => {
    const projectDelete= await Project.findByIdAndDelete(req.params.id);
    if (!projectDelete) {
        return res.status(404).json({
            'error': 'Proyecto no encontrado'
        });
    }else{
        return res.sendStatus(204);
    }
}

module.exports = ProjectController;