function generateInvitationEmailTemplate(nameUser,projectName,projectRoleName, invitationLink) {
    return `
        <div 
        style="
        font-family: Arial, sans-serif; 
        line-height: 1.6;
        ">
            <h2 
            style="
            color: #333;
            text-Align: center;
            justif-yContent: center;
            align-Content: center;
            margin: auto;
            padding-Bottom: 1rem;
            font-Size: 22px;
            font-Weight: bold;
            ">Invitación</h2>
            <p>Hola ${nameUser} 👋, has sido invitado a ser parte del siguiente proyecto: <strong>"${projectName}"</strong> con el rol de <strong>"${projectRoleName}"</strong>: </p>
            <p>Ingresa en el siguiente enlace para aceptar la invitación:</p>
            <a href="${invitationLink}">Enlace de invitación</a>
            <p style="
            font-Size: 10px;
            padding-Top: 1rem;
            text-Decoration: underline;
            ">Nota: El enlace tiene una duración de 24 horas</p>
        </div>
    `;
}

module.exports = generateInvitationEmailTemplate;