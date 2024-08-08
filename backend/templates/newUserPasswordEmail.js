function generateEmailTemplate(password) {
    const newPassword = typeof password === 'object' ? password.toString() : password;

    return `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2 style="color: #333;">Registro exitoso en GRS-Computación</h2>
            <p>Bienvenido! 👋, te has registrado correctamente.</p>
            <p>Tu nueva contraseña es: </p>
            <p><strong>${newPassword}</strong></p>
            <p>Recuerda, puedes cambiar tu contraseña desde tu perfil de usuario.</p>
        </div>
    `;
}

module.exports = generateEmailTemplate;

