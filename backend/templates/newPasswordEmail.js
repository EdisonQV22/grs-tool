// import React from 'react';

// const NewPasswordEmail = ({ password }) => {
//     return (
//         <div style={{ fontFamily: 'Arial, sans-serif', lineHeight: 1.6 }}>
//             <h1 style={{ color: '#333' }}>Tu nueva contraseña</h1>
//             <p>Hola,</p>
//             <p>Tu nueva contraseña es: <strong>{password}</strong></p>
//             <p>Recuerda cambiarla una vez inicies sesión.</p>
//         </div>
//     );
// };

// export default NewPasswordEmail;
// newPasswordEmail.js

// newPasswordEmail.js

function generateEmailTemplate(password) {
    const newPassword = typeof password === 'object' ? password.toString() : password;

    return `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2 style="color: #333;">Nueva contraseña generada</h2>
            <p>Hola 👋, tu nueva contraseña es: </p>
            <p><strong>${newPassword}</strong></p>
            <p>Recuerda, para iniciar sesión, debes ingresar con tu nueva contraseña.</p>
        </div>
    `;
}

module.exports = generateEmailTemplate;

