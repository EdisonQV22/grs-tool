'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import api from '../../../../../api';
import { getToken } from '../../../../../utils/helper';
import { useRouter, useSearchParams } from 'next/navigation';
import ActorsPage from '../actors/actorspage';
import { Fieldset } from 'primereact/fieldset';
import { Tooltip } from 'primereact/tooltip';
import { Tag } from 'primereact/tag';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { addLocale } from 'primereact/api';
import { Nullable } from "primereact/ts-helpers";
import { Chips } from 'primereact/chips';
interface Actor {
    name: string;
    description: string;
}

interface Project {
    _id: string;
    nameProject: string;
    objGeneral: string;
    objSpecific: string;
    created?: Date | null;
    endDate?: Date | null;
    actors: Actor[];
    perspective: string;
    functions: string[];
    limitations: string[];
}
addLocale('es', {
    firstDayOfWeek: 1,
    dayNames: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
    dayNamesShort: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
    dayNamesMin: ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'],
    monthNames: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    monthNamesShort: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
    today: 'Hoy',
    clear: 'Limpiar'
});
const UserProject = () => {
    const router = useRouter();
    //obtener id desde la url
    const searchParams = useSearchParams();
    const projectId = searchParams.get('id');
    const [created, setCreated] = useState<Nullable<Date>>(null);
    const [endDate, setEndDate] = useState<Nullable<Date>>(null);
    const [project, setProject] = useState<Project | null>(null);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [displayModal, setDisplayModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editedProject, setEditedProject] = useState<Project | null>(null);
    const [showProjectInfo, setShowProjectInfo] = useState(false);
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
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });
                    const projectData = {
                        ...response.data,
                        created: new Date(response.data.created),
                        endDate: new Date(response.data.endDate),
                    };
                    setProject(projectData);
                    setEditedProject(projectData);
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

    const handleEditClick = () => {
        setIsEditing(true);
    }

    const handleChipsChange = (name: string, value: Nullable<string[]>) => {
        setEditedProject((prev) => ({
            ...prev!,
            [name]: value
        }));
    };

    const handleActorCreated = async () => {
        setShowSuccessMessage(true);
        setTimeout(() => {
            setShowSuccessMessage(false);
        }, 3000);
        setDisplayModal(false);
        //MENSAJE DE CONFIRMACIÓN DE ACTOR CREADO
        toast.current?.show({ severity: 'success', summary: '', detail: 'Actor creado correctamente', life: 4000 });



    }
    const handleSaveClick = async () => {
        if (editedProject) {
            try {
                const token = getToken();
                if (!token) {
                    throw new Error('Token not found');
                }
                await api.put(`/projects/update/${projectId}`, editedProject, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setProject(editedProject);
                setIsEditing(false);
                toast.current?.show({ severity: 'success', summary: '', detail: 'Proyecto actualizado correctamente', life: 4000 });
            } catch (error) {
                console.log('Error al actualizar el proyecto', error);
            }
        }
    }
    const showDialog = () => {
        setDisplayModal(true);
    }
    //Ocultar modal
    const hideDialog = () => {
        setDisplayModal(false);
    }
    const handleManageRequirements = () => {
        if (projectId) {
            router.push(`/requirements/project-requirement?id=${projectId}`);
        } else {
            console.error('projectId no está definido para la navegación');
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (editedProject) {
            const { name, value } = e.target;
            setEditedProject({
                ...editedProject,
                [name]: value
            });
        }
    }
    const handleDateChange = (name: 'created' | 'endDate', value: Date | null) => {
        if (editedProject) {
            setEditedProject({
                ...editedProject,
                [name]: value
            });
        }
    }

    const handleToggleInfo = () => {
        setShowProjectInfo(!showProjectInfo);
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
                                marginTop: '-10px',
                            }}
                        ></i>
                    </div>
                    <div className='flex flex-wrap' style={{
                        paddingTop: '0.5rem'
                    }}>

                    </div>
                    <div className="card" style={{
                        marginTop: '-0.5rem',
                    }}>
                        <Tooltip target=".custom-target-icon" />
                        <h5 style={{
                            marginBottom: '15px',
                            fontSize: '24px',
                            justifyContent: 'center',
                            alignContent: 'center',
                            display: 'flex',
                            fontWeight: 'bold'
                        }}
                        >{project.nameProject}
                        </h5>

                        <div className="flex flex-row flex-wrap">
                            {/* <Button
                                label={showProjectInfo ? 'Ocultar detalles del proyecto' : 'Mostrar detalles del proyecto'}
                                icon={showProjectInfo ? 'pi pi-eye-slash' : 'pi pi-eye'}
                                onClick={handleToggleInfo}
                                className="p-button-text p-button-plain"
                                style={{
                                    backgroundColor: 'var(--bluegray-500)',
                                    color: 'white',
                                    fontWeight: 'bold',
                                    fontSize: '0.9rem',
                                    margin: '12px',
                                    width: '22%'
                                }}
                            /> */}
                            <Button
                                label="Actualizar información"
                                icon="pi pi-pencil"
                                onClick={handleEditClick}
                                className="p-button-text p-button-plain"
                                style={{
                                    backgroundColor: 'var(--blue-600)',
                                    color: 'white',
                                    fontWeight: 'bold',
                                    fontSize: '0.9rem',
                                    margin: '12px',
                                }}
                            />
                            <Button
                                label="Crear nuevo actor"
                                icon="pi pi-plus text-green-500"
                                onClick={showDialog}
                                className="p-button-text p-button-plain"
                                style={{
                                    backgroundColor: 'var(--blue-900)',
                                    color: 'white',
                                    fontWeight: 'bold',
                                    fontSize: '0.9rem',
                                    margin: '12px',
                                }}
                            />
                            <Button
                                label="Gestionar requisitos"
                                icon="pi pi-plus text-red-500"
                                onClick={handleManageRequirements}
                                className="p-button-text p-button-plain"
                                style={{
                                    backgroundColor: 'var(--green-500)',
                                    color: 'white',
                                    fontWeight: 'bold',
                                    fontSize: '0.9rem',
                                    margin: '12px',
                                }}
                            />
                            {/* MODAL PARA CREAR NUEVO PROYECTO */}
                            <Dialog
                                visible={displayModal}
                                onHide={hideDialog}
                                header="Crear nuevo actor"
                                modal
                                focusOnShow={false}
                                contentStyle={{ overflow: 'auto' }}
                            >
                                <ActorsPage projectId={project._id} onCancel={hideDialog} onActorCreated={handleActorCreated} />

                            </Dialog>

                        </div>
                        {!showProjectInfo && (
                            <div className="card -m-5">
                                <Fieldset className="field col-12 " legend='Objetivo General' >
                                    {isEditing ? (
                                        <InputTextarea
                                            name='objGeneral'
                                            value={editedProject?.objGeneral || ''}
                                            onChange={handleInputChange}
                                            rows={3}
                                            cols={90}
                                        />
                                    ) : (
                                        <p className='m-0'
                                        >{project.objGeneral}</p>
                                    )} </Fieldset>
                                <Fieldset className="field col-12 " legend='Objetivos específicos' >
                                    {isEditing ? (
                                        <InputTextarea
                                            name='objSpecific'
                                            value={editedProject?.objSpecific || ''}
                                            onChange={handleInputChange}
                                            rows={3}
                                            cols={90}
                                        />
                                    ) : (
                                        <p className='m-0'
                                        >{project.objSpecific}</p>

                                    )}
                                </Fieldset>
                                <Fieldset className="field col-12 " legend='Perspectiva del producto' >
                                    {isEditing ? (
                                        <InputTextarea
                                            name='perspective'
                                            value={editedProject?.perspective || ''}
                                            onChange={handleInputChange}
                                            rows={3}
                                            cols={90}
                                        />
                                    ) : (
                                        <p className='m-0'>
                                            {project.perspective || 'No se ha establecido la perspectiva del proyecto'}
                                        </p>
                                    )}
                                </Fieldset>
                                <Fieldset className="field col-12" legend="Funciones del producto">
                                    {isEditing ? (
                                        <Chips
                                            style={{
                                                width: '100%'
                                            }}
                                            name='functions'
                                            value={editedProject?.functions || []}  // Asegúrate de que sea un arreglo
                                            onChange={(e) => handleChipsChange('functions', e.value)}
                                            placeholder="Agregar una función"
                                        />
                                    ) : (
                                        <p className='m-0'>
                                            {project.functions.join(', ') || 'No hay funciones registradas'} {/* Muestra las funciones como una lista */}
                                        </p>
                                    )}
                                </Fieldset>

                                <Fieldset className="field col-12" legend="Limitaciones/Restricciones">
                                    {isEditing ? (
                                        <Chips
                                            name='limitations'
                                            value={editedProject?.limitations ?? []}  // Asegúrate de que sea un arreglo
                                            onChange={(e) => handleChipsChange('limitations', e.value ?? [])} // Proporciona un arreglo vacío si es undefined
                                            placeholder="Agregar una limitación"
                                        />
                                    ) : (
                                        <p className='m-0'>
                                            {project.limitations.join(', ') || 'No hay limitaciones registradas'}
                                        </p>
                                    )}
                                </Fieldset>

                                <Fieldset className="field col-8" legend='Actores'
                                    style={{
                                        marginLeft: '0rem'
                                    }}>
                                    {project.actors.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {actorTags}
                                        </div>
                                    ) : (
                                        <p>Aún no se han creado actores.</p>
                                    )}
                                </Fieldset>
                                <Fieldset className="field col-3 " legend='Fecha de inicio/ finalización'>
                                    {isEditing ? (
                                        <>
                                            <label>
                                                <b>Inicio: </b>
                                                <Calendar
                                                    name="created"
                                                    locale='es'
                                                    value={editedProject?.created ?? null}
                                                    onChange={(e) => handleDateChange('created', e.value as Date)}
                                                    style={{
                                                        width: '11rem',
                                                        padding: '0.5rem',
                                                    }}
                                                />
                                            </label>
                                            <label>
                                                <b>Fin: </b>
                                                <Calendar
                                                    name='endDate'
                                                    locale='es'
                                                    value={editedProject?.endDate ?? null}
                                                    onChange={(e) => handleDateChange('endDate', e.value as Date | null)}
                                                    dateFormat="dd/mm/yy"
                                                    style={{
                                                        width: '11rem',
                                                        padding: '0.5rem',
                                                    }}



                                                />
                                            </label>
                                        </>
                                    ) : (
                                        <>
                                            <p className='m-0'
                                            ><b>Inicio: </b>
                                                {project.created ? new Date(project.created).toLocaleDateString() : "-- / -- / --"}
                                            </p>
                                            <p className='m-0'
                                            ><b>Fin: </b>
                                                {project.endDate ? new Date(project.endDate).toLocaleDateString() : "-- / -- / --"}
                                            </p>
                                        </>
                                    )}

                                </Fieldset>
                            </div>
                        )}

                    </div>

                    {isEditing && (
                        <div
                            style={{
                                marginTop: '1rem',
                                justifyContent: 'center',
                                display: 'flex',
                            }}>
                            <Button
                                onClick={handleSaveClick}
                                style={{
                                    backgroundColor: 'var(--blue-800)',
                                    color: 'white',
                                    marginRight: '1rem',
                                    fontWeight: 'bold'
                                }}
                            >Guardar cambios</Button>
                        </div>
                    )}
                    <Toast ref={toast} position='top-right' style={{
                        paddingTop: '5rem',
                        backgroundColor: 'var(--blue-300);'
                    }} />
                </div>
            </div>
        </div>
    );
};

export default UserProject;
