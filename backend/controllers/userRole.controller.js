'use strict'

const UserRole = require('../models/userRole.model');
const UserRoleController= {};

//CREAR UN NUEVO ROL EN UN PROYECTO
UserRoleController.createRole = async (req, res) => {
    try {
        const userRole = new UserRole({ ...req.body, project: req.params.projectId});
        await userRole.save();
        res.status(201).send({message: 'Role created successfully', userRole});
    }
    catch (error) {
        console.log('Error'+ error);
        res.status(400).send({error: error.message});
    }
}

//OBTENER ROL POR SLUG
UserRoleController.getRole = async (req, res) => {
    try {
        const role = await UserRole.findOne({slug: req.params.slug});
        if(!role){
            return res.status(404).send({error: 'Role not found'});
        }
        res.status(200).send(role);
    }catch (error) {
        console.log('Error'+ error);
        res.status(400).send({error: error.message});
    }
}

//OBTENER TODOS LOS ROLES POR PROYECTO
UserRoleController.getRoles = async (req, res) => {
    try {
        const roles = await UserRole.find({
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
UserRoleController.updateRole = async (req, res) => {
    try {
        const result= await UserRole.findByIdAndUpdate(req.params.id, {...req.body}, {new: true});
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
UserRoleController.deleteRole = async (req, res) => {
    try {
        const result = await UserRole.findByIdAndUpdate(req.params.id, {active: false}, {new: true});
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

module.exports= UserRoleController;