const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Esquema base para todos los requisitos
const RequirementSchema = new Schema({
    //name: { type: String, required: true },
    description: { type: String, required: true, unique:false },
    priority: { type: String, enum:['alta', 'media', 'baja'], default:'alta' },
    state: { type: String, enum: ['en revisión', 'validado', 'aprobado', 'rechazado'], default: 'en revisión' },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    requirementID: { type: String},
    type: { type: String, required: true },
    active:{ type:Boolean, default:true},
    versionHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'RequirementVersion' }]
}, {
    discriminatorKey: 'type',
    collection: 'requirements',
    timestamps: true,
});

const counterSchema = new mongoose.Schema({
    _id: {type:String, required:true},
    sequence_value: {type:Number, required:true},
    projectId: {
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
    type: {
        type: String,
        enum: ['Functional', 'NonFunctional'],
        required: true
    }
});

const Counter = mongoose.model('Counter', counterSchema);
// Middleware para asignar el ID a los RF y RFN
RequirementSchema.pre('save', async function(next) {
    if (!this.requirementID) {
        try {
            const prefix = this.type === 'Functional' ? 'RF' : 'RNF';
            console.log(`Asignando ID a un nuevo requisito de tipo ${this.type}`);
            console.log('prefix', prefix);
            const counterId= `${this.projectId}_${prefix}`;
            console.log(`Buscando o creando contador con ID: ${counterId}`);
            const counter = await Counter.findByIdAndUpdate(
                counterId,
                { $inc: { sequence_value: 1 } },
                { new: true, upsert: true}
            ).exec();
            console.log(`Nuevo valor del contador: ${counter.sequence_value}`);
            const sequenceNumber = counter.sequence_value.toString().padStart(3, '0');
            this.requirementID = `${prefix}${sequenceNumber}`;
            console.log(`Nuevo requirementID asignado: ${this.requirementID}`);
        } catch (error) {
            return next(error);
        }
    }
    next();
});

const initializeCounter = async (projectId, type) => {
    const prefix = type === 'Functional' ? 'RF' : 'RNF';
    const counterId = `${projectId}_${prefix}`;

    const counter = await Counter.findById(counterId);
    if (!counter) {
        await new Counter({
            _id: counterId,
            sequence_value: 0,
            projectId: projectId,
            type: type
        }).save();
    }
};


// Modelo base para todos los requisitos
const Requirement = mongoose.model('Requirement', RequirementSchema);

// Modelo para requisitos funcionales
const FunctionalRequirementSchema = new mongoose.Schema({
    name: { type: String, required: true },
    elicitationTechnique: {
        name: { type: String, required: true },
        documents: [{ type: String }]
    },
    actors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Project.actors' }],
});

// Modelo para requisitos no funcionales
const NonFunctionalRequirementSchema = new mongoose.Schema({
    qualityAttribute: {
        name: { type: String, required: true }
    },
    
});

// Define los modelos discriminatorios
const FunctionalRequirement = Requirement.discriminator('Functional', FunctionalRequirementSchema);
const NonFunctionalRequirement = Requirement.discriminator('NonFunctional', NonFunctionalRequirementSchema);

// Validación utilizando Joi
RequirementSchema.methods.joiValidate = (obj) => {
    const joi = require('joi');

    // Esquema base común para ambos tipos de requisitos
    let baseSchema = joi.object({
        name: joi.string().required(),
        description: joi.string().required(),
        priority: joi.string(),
        state: joi.string(),
        projectId: joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
        requirementID: joi.string().allow(''),
        type: joi.string().valid('Functional', 'NonFunctional').required()
    });

    // Esquema específico para requisitos funcionales
    let functionalSchema = baseSchema.keys({
        elicitationTechnique: joi.object({
            name: joi.string().required(),
            description: joi.string().allow('')
        }).required(),
        actors: joi.array().items(joi.string().regex(/^[0-9a-fA-F]{24}$/)).required()
    });

    // Esquema específico para requisitos no funcionales
    let nonFunctionalSchema = baseSchema.keys({
        qualityAttribute: joi.object({
            name: joi.string().required(),
            description: joi.string().allow('')
        }).required()
    });

    if (obj.type === 'Functional') {
        return functionalSchema.validate(obj);
    } else if (obj.type === 'NonFunctional') {
        return nonFunctionalSchema.validate(obj);
    }
};

module.exports = {
    Requirement,
    FunctionalRequirement,
    NonFunctionalRequirement,
    initializeCounter,
    Counter
};
