const jwt = require('jsonwebtoken');

exports.createToken = (user) => {
    try {
        if (!process.env.TOKEN_SECRET) {
            throw new Error('La variable de entorno TOKEN_SECRET no está definida.');
        }

        if (!user || !user._id) {
            throw new Error('No se proporcionó un usuario válido.');
        }
    const payload = {
        id: user._id,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24 * 2)
    }

    return jwt.sign(payload, process.env.TOKEN_SECRET);
    } catch (error) {
        throw new Error('Error al crear el token: ' + error.message);
    }
}
