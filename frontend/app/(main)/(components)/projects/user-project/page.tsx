'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import api from '../../../../../api';
import { on } from 'events';
import { getToken } from '../../../../../utils/helper';
import { useRouter, useSearchParams } from 'next/navigation';
import AddActors from '../actors/page';
import { InputTextarea } from 'primereact/inputtextarea';
import { Calendar } from 'primereact/calendar';
import { Fieldset } from 'primereact/fieldset';
import { Tooltip } from 'primereact/tooltip';
import { Tag } from 'primereact/tag';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';

interface Actor {
    name: string;
    description: string;
}

interface Project {
    _id: string;
    nameProject: string;
    objGeneral: string;
    objSpecific: string;
    created: Date;
    endDate: Date;
    actors: Actor[];
}
const UserProject = () => {
    const router = useRouter();
    //obtener id desde la url
    const searchParams = useSearchParams();
    const projectId = searchParams.get('id');
    const [project, setProject] = useState<Project | null>(null);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [displayModal, setDisplayModal] = useState(false);
    const toast = useRef<Toast>(null);
    useEffect(() => {
        if (projectId) {
            const fetchProject = async () => {
                try {
                    const token = getToken();
                    if (!token) {
                        throw new Error('Token not found');
                    }
                    const response = await api.get(`/projects/${projectId}`, {
                        withCredentials: true
                    });
                    setProject(response.data);
                } catch (error) {
                    console.log('Error', error);
                }
            };
            fetchProject();

        }
    }, [projectId]);
    if (!project) {
        return <div className='' style={{
            marginTop: '10rem',
            marginLeft: '10rem',
            fontWeight: 'bold',
            fontSize: '1.15rem'
        }}>No se encontro ningun proyecto</div>
    }
    const actorTags = project.actors.map((actor: Actor) => (
        <Tag key={actor.name} value={actor.name} className='mr-2'></Tag>
    ));

    const handleActorCreated = () => {
        setShowSuccessMessage(true);
        setTimeout(() => {
            setShowSuccessMessage(false);
        }, 3000);
        setDisplayModal(false);
        //MENSAJE DE CONFIRMACIÓN DE ACTOR CREADO
        toast.current?.show({ severity: 'success', summary: '', detail: 'Actor creado correctacmente', life: 4000 });
    }
    const showDialog = () => {
        setDisplayModal(true);
    }
    //Ocultar modal
    const hideDialog = () => {
        setDisplayModal(false);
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
                    <Tooltip target=".custom-target-icon" />
                    <div
                        className='custom-target-icon'
                        onClick={() => router.push('/projects')}
                        data-pr-tooltip='Regresar a mis proyectos'
                        data-pr-position="mouse"

                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.8rem',
                            color: 'rgba(0,0,0,0.9)',
                            transition: 'background-color 0.3s ease',
                            backgroundColor: 'white',
                            border: 'none',
                            marginTop: '-10px',
                            width: '40px',
                            height: '40px',
                            cursor: 'pointer'
                        }}
                    >
                        <i
                            className="pi pi-arrow-left custom-target-icon"
                            style={{
                                fontSize: '1.8rem',
                                color: 'rgba(0,0,0,0.9)',
                                transition: 'background-color 0.3s ease',
                                backgroundColor: 'white',
                                border: 'none',
                                marginTop: '-10px', // Ajusta según sea necesario
                            }}
                        ></i>
                    </div>
                    <h5 style={{
                        marginBottom: '10px',
                        fontSize: '26px',
                    }}>Detalles del proyecto</h5>
                    {/* Crear nuevo actor */}
                    <div className="col-12 lg:co-6 xl:col-3">
                        <div className="card mb-0 cursor-pointer shadow-5"
                            onClick={showDialog}
                            style={{
                                backgroundColor: 'var(--blue-900)',
                                transition: 'background-color 0.3s ease',
                                justifyContent: 'right',
                                width: '225px',
                                display: 'flex',
                                height: '3rem ',
                                marginLeft: '30rem',
                                position: 'absolute',
                                marginTop: '-3.25rem',
                                paddingBottom: '2.5rem'
                            }}
                        >
                            <div className="flex align-items-center justify-content-center" style={{
                                height: '1.5rem'
                            }}>
                                <div>
                                    <span className="block font-medium mb-3"
                                        style={{
                                            color: 'white',
                                            fontWeight: 'bold'
                                        }}>Crear nuevo actor</span>
                                </div>
                                <div className="flex align-items-center justify-content-center border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                                    <i className="pi pi-plus text-green-500"
                                        style={{
                                            fontSize: '1.7rem',
                                            marginTop: '-1rem',
                                            alignContent: 'center'
                                        }} />
                                </div>
                            </div>
                        </div>
                        {/* MODAL PARA CREAR NUEVO PROYECTO */}
                        <Dialog
                            visible={displayModal}
                            onHide={hideDialog}
                            header="Crear nuevo actor"
                            modal
                            focusOnShow={false}
                            contentStyle={{ overflow: 'auto' }}
                        >
                            <AddActors projectId={project._id} onCancel={hideDialog} onActorCreated={handleActorCreated} />

                        </Dialog>
                    </div>
                    <div className="col-12 lg:co-6 xl:col-3">
                        <div className="card mb-0 cursor-pointer shadow-5"
                            onClick={() => router.push('/requirements/project-requirement')}
                            style={{
                                backgroundColor: 'var(--green-500)',
                                transition: 'background-color 0.3s ease',
                                justifyContent: 'right',
                                width: '225px',
                                display: 'flex',
                                height: '3rem ',
                                marginLeft: '46rem',
                                position: 'absolute',
                                marginTop: '-4.25rem',
                                paddingBottom: '2.5rem'
                            }}
                        >
                            <div className="flex align-items-center justify-content-center" style={{
                                height: '1.5rem'
                            }}>
                                <div>
                                    <span className="block font-medium mb-3"
                                        style={{
                                            color: 'white',
                                            fontWeight: 'bold'
                                        }}>Gestionar requisitos</span>
                                </div>
                                <div className="flex align-items-center justify-content-center border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                                    <i className="pi pi-plus text-red-500"
                                        style={{
                                            fontSize: '1.7rem',
                                            marginTop: '-1rem',
                                            alignContent: 'center'
                                        }} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-wrap' style={{
                        paddingTop: '0.5rem'
                    }}>

                    </div>
                    <div className="p-fluid formgrid grid">
                        <Fieldset className="field col-12 " legend='Nombre'>
                            <p className='m-0'
                            >{project.nameProject}</p></Fieldset>
                        <Fieldset className="field col-12 " legend='Objetivo General'>
                            <p className='m-0'
                            >{project.objGeneral}</p> </Fieldset>
                        <Fieldset className="field col-12 " legend='Objetivos específicos'>
                            <p className='m-0'
                            >{project.objSpecific}</p></Fieldset>
                        <Fieldset className="field col-3 " legend='Fecha de inicio/ finalización'>
                            <p className='m-0'
                            ><b>Inicio: </b>
                            {project.created ? new Date(project.created).toLocaleDateString() : "-- / -- / --"}
                            </p>
                            <p className='m-0'
                            ><b>Fin: </b>
                            {project.endDate ? new Date(project.endDate).toLocaleDateString() : "-- / -- / --"}
                            </p></Fieldset>
                        <Fieldset className="field col-8"  legend='Actores'
                        style={{
                            marginLeft:'3rem'
                        }}>
                            {project.actors.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {actorTags}
                                </div>
                            ) : (
                                <p>Aún no se han creado actores.</p>
                            )}
                        </Fieldset>
                        <Fieldset className="field col-12 " legend='Roles del proyecto'>
                            <p className='m-0'
                            >{project.nameProject}</p></Fieldset>
                        <Fieldset className="field col-12 " legend='Colaboradores'>
                            <p className='m-0'
                            >{project.nameProject}</p></Fieldset>
                    </div>
                    <Toast ref={toast} position='top-right'style={{
                        paddingTop:'5rem',
                        backgroundColor:'var(--blue-300);'
                    }}/>
                </div>
            </div>
        </div>
    );
};

export default UserProject;
