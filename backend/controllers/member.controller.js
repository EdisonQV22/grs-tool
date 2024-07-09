'use strict'
const Member =require('../models/member.model');
const MemberController = {};
const Project = require('../models/project.model');

//Agregar un miembro a un proyecto por correo o usuario, se envía un email al correo del usuario colaborador