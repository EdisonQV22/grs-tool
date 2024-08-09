'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { getToken, removeToken } from '../../../../../../utils/helper';
import api from '../../../../../../api';
import { Column } from 'primereact/column';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';
import { Toast } from 'primereact/toast';
import { relative } from 'path';
interface DecodedToken {
    userId: string;
    projectRoleId: string;
    role: string;
    exp: number;
    userRoleId: string;
}
interface Project {
    _id: string,
    nameProject: string,
}

const AcceptedInvitation: React.FC = () => {
    const [project, setProject] = useState<Project | null>(null);
    const [userRole, setUserRole] = useState('');
    const [decodedToken, setDecodedToken] = useState<DecodedToken | null>(null);
    const searchParams = useSearchParams();
    const token = searchParams.get('token');
    const toast = useRef<Toast>(null);
    const router = useRouter();

    useEffect(() => {
        const storedToken = getToken();
        if (!storedToken) {
            // Redirige a la página de inicio de sesión si no hay token
            router.push(`/?returnUrl=${encodeURIComponent(window.location.href)}`);
        } else {
            try {
                const decodedStoredToken = jwtDecode<DecodedToken>(storedToken);
                console.log('Token decodificado almacenado:', decodedStoredToken); // Log para verificar el token decodificado
                if (typeof token === 'string') {
                    const decoded = jwtDecode<DecodedToken>(token);
                    console.log('Token decodificado del parámetro:', decoded); // Log para verificar el token decodificado del parámetro
                    if (decodedStoredToken.userId !== decoded.userId) {
                        console.log('Los IDs de usuario no coinciden, redirigiendo al login');
                        removeToken();
                        router.push(`/?returnUrl=${encodeURIComponent(window.location.href)}`);
                    }else{
                        setDecodedToken(decoded);
                        console.log('Información decodificada:', decoded);
                        fetchProject(decoded.projectRoleId);
                        console.log('user roleee: ', decoded.userRoleId);
                        setUserRole(decoded.userRoleId);
                    }
                }
            } catch (error) {
                console.error('Error al decodificar el token:', error);
            }
        }
    }, [token]);
    useEffect(() => {
        console.log('User Role:', userRole);
    }, [userRole]);
    const [roleName, setRoleName] = useState('');

    useEffect(() => {
        const fetchRoleName = async () => {
            try {
                const response = await api.get(`/project-roles/${userRole}`, {
                    headers:{
                        'Authorization': `Bearer ${token}`
                    }
                });
                setRoleName(response.data.name);
            } catch (error) {
                console.error('Error al obtener el nombre del rol:', error);
            }
        };

        if (userRole) {
            fetchRoleName();
        }
    }, [userRole]);
    //Obtener datos del proyecto
    const fetchProject = async (projectId: string) => {
        try {
            console.log('Project ID: ', projectId);
            const response = await api.get(`/projects/${projectId}`, {
                headers:{
                    'Authorization': `Bearer ${token}`
                }
            });
            setProject(response.data);
        } catch (error) {
            console.error('Error al obtener la información del proyecto:', error);
        }
    };
    console.log('Nombre del proyecto:', project?.nameProject);
    //Aceptar invitación
    const handleAcceptInvitation = async () => {
        try {
            if (decodedToken) {
                const response = await api.get(`/invitations/accept-invitation/${token}`, {
                    headers:{
                        'Authorization': `Bearer ${token}`
                    }
                });
                console.log('Invitación aceptada:', response.data);
            }
            if (toast.current) {
                toast.current.show({ severity: 'success', summary: '¡Éxito!', detail: '¡Te has agregado exitosamente al proyecto!', life: 3000 });
            }
        } catch (error) {
            console.error('Error al aceptar la invitación:', error);
        }
    }

    return (
        <div className="grid shadow-5" style={{
            width: '67rem',
            marginBottom: '-30px',
            marginLeft: '-10rem',

        }}>

            <div className="col-12">
                <div className="card">
                    <h2 style={{
                        textAlign: 'center',
                        fontWeight: 'bold',
                        fontSize: '20px',
                        fontFamily: '"Poppins", sans-serif',
                        color: '#424242',
                        paddingBottom: '1.5rem'
                    }}>Invitación a colaborar en un proyecto:</h2>
                    {project ? (
                        <div className="p-fluid formgrid grid">
                            <p style={{
                                textAlign: 'justify',
                                fontSize: '1.2rem',
                                color: '#424242',
                                paddingBottom: '1.5rem'
                            }}>Has sido invitado a colaborar en el proyecto: "<strong>{project.nameProject}</strong>", como "<strong>{roleName}</strong>". Por favor, haz clic en el botón <strong>"Sí"</strong> para aceptar la invitación, o <strong>"No"</strong> para rechazar la invitación.</p>

                        </div>
                    ) : (
                        <p>Cargando información del proyecto...</p>
                    )}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexDirection: 'row',
                        marginTop: '1rem',
                    }}>
                        <Button label="Si"
                            onClick={handleAcceptInvitation}
                            className='shadow-6 borde-none'
                            style={{
                                borderRadius: '10px',
                                fontSize: '16px',
                                fontFamily: '"Poppins", sans-serif',
                                alignItems: 'center',
                                width: '12%',
                                height: '2.5rem',
                                color: '#ffffff ',
                                backgroundColor: '#1C4587',
                                position: 'relative',
                                justifyContent: 'center', // Centrar horizontalmente
                                alignContent: 'center', // Centrar verticalmente
                                margin: '10px' // Centrar respecto a su contenedor padre
                            }
                            } />
                        <Button
                            label='No'
                            className='shadow-6 border-none'
                            style={{
                                borderRadius: '10px',
                                fontSize: '16px',
                                fontFamily: '"Poppins", sans-serif',
                                alignItems: 'center',
                                width: '12%',
                                height: '2.5rem',
                                color: '#ffffff ',
                                backgroundColor: '#E22B12',
                                position: 'relative',
                                justifyContent: 'center', // Centrar horizontalmente
                                alignContent: 'center', // Centrar verticalmente
                                margin: '10px' // Centrar respecto a su contenedor padre
                            }
                            }
                        ></Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AcceptedInvitation;
