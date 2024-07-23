const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Esquema base para todos los requisitos
const RequirementSchema = new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    priority: { type: String, enum:['alta', 'media', 'baja'], default:'alta' },
    state: { type: String, enum: ['en revisión', 'validado', 'aprobado', 'rechazado'], default: 'en revisión' },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    requirementID: { type: String, unique: true},
    type: { type: String, required: true },
    active:{ type:Boolean, default:true}
}, {
    discriminatorKey: 'type',
    collection: 'requirements',
    timestamps: true,
});

// Middleware para asignar el ID a los RF y RFN
RequirementSchema.pre('save', function(next) {
    if (!this.requirementID) {
        if (this.type === 'Functional') {
            this.requirementID = `RF${Date.now().toString().slice(-5)}`;
        } else if (this.type === 'NonFunctional') {
            this.requirementID = `RFN${Date.now().toString().slice(-5)}`;
        }
    }
    next();
});

// Modelo base para todos los requisitos
const Requirement = mongoose.model('Requirement', RequirementSchema);

// Modelo para requisitos funcionales
const FunctionalRequirementSchema = new mongoose.Schema({
    elicitationTechnique: {
        name: { type: String, required: true }
    },
    actors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Project.actors' }]
});

// Modelo para requisitos no funcionales
const NonFunctionalRequirementSchema = new mongoose.Schema({
    qualityAttribute: {
        name: { type: String, required: true }
    }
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
    NonFunctionalRequirement
};
