const mongoose= require('mongoose');
const User = require('./models/user.model');
const UserRole = require('./models/userRole.model');
const Project = require('./models/project.model');
const {initializeCounter} = require('./models/requirement.model');
const helper = require('./lib/helper');

const connectDB = async (uri) => {
    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            // useCreateIndex: true,
            // useFindAndModify: false,
            useUnifiedTopology: true
        });
        console.log('Base de datos OK');
    } catch (err) {
        console.error("No se ha podido conectar a la base de datos",err);
        process.exit(1);
    }
}

//Creación de usuario por defecto

const createUserDefault = async () => {
    try{
        const user = await User.find();
        if(user.length === 0){
            const newUser = new User({
                // firstName: process.env.DEFAULT_USER_FIRST_NAME,
                firstName: "Edison",
                // lastName: process.env.DEFAULT_USER_LAST_NAME,
                lastName: "QV",
                // email: process.env.DEFAULT_USER_EMAIL,
                email: "edinson.quizhpe@unl.edu.ec",
                // password: await helper.encryptPassword(process.env.DEFAULT_USER_PASSWORD),
                password: await helper.encryptPassword("admin123"),
                admin: true
            });
            await newUser.save();
            console.log('Administrador Creado Exitosamente');
        }
    }catch(err){
            console.error('Error al crear el administrador por defecto',err);
        }
    }

//Creacion de roles por defecto

const createRolesDefault = async () => {
    try{
        const count = await UserRole.estimatedDocumentCount();
        if(count === 0){
            await UserRole.insertMany([
                {
                    name: 'admin',
                    permissions:[1]
                },
                {
                    name: 'gestor del proyecto',
                    permissions:[2,3,4]
                },
                {
                    name: 'analista de negocios',
                    permissions:[5,6]
                },
                {
                    name: 'validador',
                    permissions:[7]
                }
            ]);
        console.log('Roles Creados exitosamente');
    }else{
        console.log('OK');
    }
    }catch(err){
        console.error('Error al crear roles por defecto',err);
    }
}   

// Inicialización de contadores para proyectos existentes
 const initializeProjectCounters = async () => {
     try {
         const projects = await Project.find();
         for (const project of projects) {
             await initializeCounter(project._id, 'Functional');
             await initializeCounter(project._id, 'NonFunctional');
         }
         console.log('Contadores inicializados correctamente');
     } catch (error) {
         console.error('Error inicializando contadores:', error);
     }
 }

//Inicializacion de la base de datos
const initDB = async () => {
    let uri;
    if(process.env.NODE_ENV_TEST === 'test'){
        uri = process.env.MONGODB_URI_TEST;
    }else{
        uri= process.env.MONGODB_URI;
    }
    await connectDB(uri);
    await createUserDefault();
    await createRolesDefault();
    await initializeProjectCounters();
}

initDB();

module.exports = mongoose;