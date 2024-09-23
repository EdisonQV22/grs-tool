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

interface Project {
    _id: string,
    nameProject: string,
}

const AcceptedInvitation: React.FC = () => {
    const [project, setProject] = useState<Project | null>(null);
    const [userRole, setUserRole] = useState('');
    const searchParams = useSearchParams();
    const token = searchParams.get('token');
    const toast = useRef<Toast>(null);
    const router = useRouter();

    const decodeToken = (token: string) => {
        try {
          const decoded = jwtDecode(token);
          console.log('Decoded Token:', decoded);
          return decoded;
        } catch (error) {
          console.error('Error decoding token:', error);
          return null;
        }
      };
    useEffect(() => {
        const storedToken = getToken();
        console.log('token obtenido:', storedToken); // Log para verificar el token almacenado
        
    },);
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
