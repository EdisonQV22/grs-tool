const ProjectRole = require('../models/projectRole.model')

const ProjectRoleController= {};

//Crear nuevo rol de proyecto
ProjectRoleController.createRole =async(req,res)=>{
    try {
        const { name } = req.body;

        const existingRole = await ProjectRole.findOne({ name });
        if (existingRole) {
            return res.status(400).json({ message: 'El rol de proyecto ya existe' });
        }

        const newRole = new ProjectRole({ name });
        await newRole.save();

        res.status(201).json({ message: 'Rol de proyecto creado con éxito', newRole });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear rol de proyecto', error });
    }
};
//Obtener todos los roles de proyecto
ProjectRoleController.getAllRoles =async(req,res)=>{
    try {
        const roles = await ProjectRole.find();
        res.status(200).json(roles);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener roles de proyecto', error });
    }
};


module.exports= ProjectRoleController;