'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import api from '../../../../api';
import { on } from 'events';
import { getToken } from '../../../../utils/helper';
import UserProjectsTable from './all/userProjects';
import CreateNewProject from './newproject/createproject';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
interface DropdownItem {
    name: string;
    code: string;
}
const Projects = () => {

    const [displayModal, setDisplayModal] = useState(false);
    const toast = useRef<Toast>(null);
    useEffect(() => {
        loadProjects();
    }, []);
    const loadProjects = async () => {
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            const response = await api.get('/projects/user',
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
            setProjects(response.data);
        } catch (error) {
            console.error('Error al cargar proyectos: ', error);

        }
    }

    const handleProjectCreated = async () => {
        await loadProjects();
        setShowSuccessMessage(true);
        setTimeout(() => {
            setShowSuccessMessage(false);
        }, 3000);
        setDisplayModal(false);
        //MENSAJE DE CONFIRMACIÓN DE PROYECTO CREADO
        toast.current?.show({ severity: 'success', summary: '', detail: 'Proyecto creado correctamente', life: 4000 });
    }
    const showDialog = () => {
        setDisplayModal(true);
    }
    //Ocultar modal
    const hideDialog = () => {
        setDisplayModal(false);
    }
    interface Actor {
        name: string;
        description: string;
    }
    interface Requirement {
        _id: string;
        requirementID: string;
        description: string;
        priority: string;
        state: string;
        projectId: string;
        type: string;
        elicitationTechnique: {
            name: string;
            documents?: string[];
        };
        actors: string[];
        qualityAttribute: {
            name: string;
        };
    }
    interface Project {
        _id: string,
        nameProject: string,
        objGeneral: string,
        objSpecific: string,
        created: Date,
        endDate: Date,
        actors: Actor[],
        requirements: Requirement[],
        perspective: string,
        functions: string[],
        limitations: string[],
    }
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [projects, setProjects] = useState<Project[]>([]);
    const handleDeleteProject = (projectId: string) => {
        setProjects((prevProjects) => prevProjects.filter((project) => project._id !== projectId))
    }

    return (
        <div className="grid">
            <div className="col-12" style={{
                marginLeft: '-10px'
            }}>
                <div className="card" style={{
                    marginTop: '-30px',
                    marginLeft: '-150px'
                }}>
                    <h5 style={{
                        marginBottom: '10px',
                        fontSize: '30px',
                    }}>Mis Proyectos</h5>
                    <small id="username-help" style={{
                        fontStyle: 'italic',
                        fontSize: '0.9rem',
                    }}>
                        Gestiona y administra tus proyectos
                    </small>
                    {/* Crear nuevo proyecto */}
                    <div className="col-12 lg:co-6 xl:col-3">
                        <Button className="card mb-0 cursor-pointer shadow-5 bg-blue-900"
                            onClick={showDialog}
                            style={{
                                transition: 'background-color 0.3s ease',
                                justifyContent: 'right',
                                width: '175px',
                                border: 'none',
                                display: 'flex',
                                height: '4.5rem ',
                                marginLeft: '46rem',
                                position: 'absolute',
                                marginTop: '-5rem',
                                paddingBottom: '.5rem',
                            }}

                        >
                            <div className="flex align-items-center justify-content-center" style={{
                                height: '1.5rem'
                            }}>
                                <div>
                                    <span className="block font-medium mb-3" style={{
                                        color: 'white',
                                        fontWeight: 'bold',
                                        fontSize: '1.05rem',
                                    }}>Crear nuevo proyecto</span>
                                </div>
                                <div className="flex align-items-center justify-content-center border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                                    <i className="pi pi-plus text-green-500"
                                        style={{
                                            fontSize: '1.7rem',
                                            alignContent: 'center',
                                        }} />
                                </div>
                            </div>
                        </Button>
                        {/* MODAL PARA CREAR NUEVO PROYECTO */}
                        <Dialog
                            visible={displayModal}
                            onHide={hideDialog}
                            header="Crear nuevo proyecto"
                            style={{
                                width: '50rem'
                            }}
                            modal
                            focusOnShow={false}
                            contentStyle={{ overflow: 'auto' }}
                        >
                            <CreateNewProject onCancel={hideDialog} onProjectCreated={handleProjectCreated} />

                        </Dialog>
                    </div>
                    <div className='flex flex-wrap' style={{
                        paddingTop: '0.5rem'
                    }}>

                    </div>
                    <Toast ref={toast} position='top-right' style={{
                        paddingTop: '5rem',
                        backgroundColor: 'var(--blue-300);'
                    }} />
                    <UserProjectsTable projects={projects} onDeleteProject={handleDeleteProject}></UserProjectsTable>
                </div>
            </div>
        </div>
    );
};

export default Projects;
