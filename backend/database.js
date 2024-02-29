const moongose = require('mongoose');
const User = require('./models/user.model');
const Project = require('./models/project.model');
const Role = require('./models/role.model');
const helper = require('./lib/helper');

const connectDB = async (uri) => {
    try {
        await moongose.connect(uri, {
            useNewUrlParser: true,
            // useCreateIndex: true,
            // useFindAndModify: false,
            useUnifiedTopology: true
        });
        console.log('Base de datos OK');
    } catch (err) {
        console.error("NO se ha podido conectar a la base de datos",err);
    }
}

//Creación de usuario por defecto

const createUserDefault = async () => {
    try{
        const user = await User.find();
        if(user.length === 0){
            const newUser = new User({
                // firstName: process.env.DEFAULT_USER_FIRST_NAME,
                firstName: "admin",
                // lastName: process.env.DEFAULT_USER_LAST_NAME,
                lastName: "admin",
                // email: process.env.DEFAULT_USER_EMAIL,
                email: "admin_grs@unl.edu.ec",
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
        const count = await Role.estimatedDocumentCount();
        if(count === 0){
            await Role.insertMany([
                {
                    roleName: 'admin',
                    permissions:[1]
                },
                {
                    roleName: 'project manager',
                    permissions:[2]
                },
                {
                    roleName: 'developer',
                    permissions:[3]
                },
                {
                    roleName: 'quality auditor',
                    permissions:[4]
                },
                {
                    roleName: 'analyst',
                    permissions:[5]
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
}

initDB();

module.exports = moongose;