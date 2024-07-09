'use strict'

const Role = require('../models/role.model');
const RoleController= {};

//CREAR UN NUEVO ROL EN UN PROYECTO
RoleController.createRole = async (req, res) => {
    try {
        const role = new Role({ ...req.body, project: req.params.projectId});
        await role.save();
        res.status(201).send({message: 'Role created successfully', role});
    }
    catch (error) {
        console.log('Error'+ error);
        res.status(400).send({error: error.message});
    }
}

//OBTENER TODOS LOS ROLES POR PROYECTO
RoleController.getRoles = async (req, res) => {
    try {
        const roles = await Role.find({
            $and:[
                {active: true,},
                {$or:[{project: req.params.projectId}, {project:null}]}
            ]
        });
        res.status(200).send(roles);
    }
    catch (error) {
        console.log('Error'+ error);
        res.status(400).send({error: error.message});
    }
}

//ACTUALIZAR ROL
RoleController.updateRole = async (req, res) => {
    try {
        const result= await Role.findByIdAndUpdate(req.params.id, {...req.body}, {new: true});
        if(!result){
            return res.status(404).send({error: 'Role not found'});
        }
        res.status(200).send({message: 'Role updated successfully', role: result});
    }
    catch (error) {
        console.log('Error'+ error);
        res.status(400).send({error: error.message});
    }
}

//DESACTIVAR ROL
RoleController.deleteRole = async (req, res) => {
    try {
        const result = await Role.findByIdAndUpdate(req.params.id, {active: false}, {new: true});
        if(!result){
            return res.status(404).send({error: 'Role not found'});
        }
        res.status(200).send({message: 'Role deleted successfully', role: result});
    }
    catch (error) {
        console.log('Error'+ error);
        res.status(400).send({error: error.message});
    }
}

module.exports= RoleController;