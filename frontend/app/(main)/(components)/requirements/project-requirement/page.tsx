'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Message } from 'primereact/message';
import api from '../../../../../api';
import { getToken } from '../../../../../utils/helper';
import { useRouter, useSearchParams } from 'next/navigation';
import { Tooltip } from 'primereact/tooltip';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dialog } from 'primereact/dialog';
import { get } from 'http';
interface Project {
    _id: string,
    nameProject: string,
    objGeneral: string,
    objEspecific: string,
    created: Date,
    endDate: Date
}
interface elicitationTechnique {
    name: string;
}
interface Requirement {
    _id: string;
    name: string;
    description: string;
    type: string;
    status: string;
    requirementID: string;
    elicitationTechnique: { name: string };
    priority?: string;
    qualityAttribute: { name: string };


}
const Requirements = () => {

    const router = useRouter();
    const searchParams = useSearchParams();
    const projectId = searchParams.get('id');
    const [requirements, setRequirements] = useState<Requirement[]>([]);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [project, setProject] = useState<Project | null>(null);
    const [projectName, setName] = useState('');
    const [selectedRequirement, setSelectedRequirement] = useState<Requirement | null>(null);
    const [isModalVisible, setIsModalVisible] = useState(false);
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
                    const projectData = response.data;
                    setProject(projectData);
                    setName(projectData.nameProject);
                } catch (error) {
                    console.log('Error', error);
                }
            };
            fetchProject();

        }
    }, [projectId]);
    useEffect(() => {
        if (projectId) {
            fetchRequirements();
        }
    }, [projectId]);
    const fetchRequirements = async () => {
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            const response = await api.get(`/requirements/all-requirements/${projectId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
            setRequirements(response.data);
            console.log('Requirements: ', response.data);
        } catch (error) {
            console.error('Fetch requirements error:', error);
        }
    };



    const handleCreateNeWRequirement = () => {
        if (projectId) {
            router.push(`/requirements/new-requirement?id=${projectId}`);
        } else {
            console.error('projectId no está definido para la navegación');
        }
    };



    const functionalRequirements = requirements.filter(req => req.type === 'Functional');
    const nonFunctionalRequirements = requirements.filter(req => req.type === 'NonFunctional');
    //Abrir modal
    const handleViewRequirement = (requirement: Requirement) => {
        setSelectedRequirement(requirement);
        setIsModalVisible(true);
    };
    //Cerrar modal
    const handleCloseModal = () => {
        setIsModalVisible(false);
        setSelectedRequirement(null);
    };
    const actionRequirementTemplate = (rowData: Requirement) => {
        return (
            <div className='actions'>

                <Button icon='pi pi-eye' className='p-button-rounded p-button-info'
                    tooltip='Ver requisito'
                    tooltipOptions={{ style: { width: '210px' } }}
                    onClick={() => handleViewRequirement(rowData)}
                    rounded text raised
                    size='small'
                    style={{
                        color: 'var(--green-600)',
                        margin: '5px'
                    }}></Button>
                <Button icon='pi pi-pencil' className='p-button-rounded p-button-info p-mr-2'
                    tooltip='Editar requisito'
                    tooltipOptions={{ style: { width: '200px' } }}
                    onClick={() => router.push(`/requirements/edit-requirement?id=${rowData._id}&projectId=${projectId}`)}
                    rounded text raised
                    size='small'
                    style={{
                        margin: '5px'
                    }}></Button>

                <Button icon='pi pi-history' className='p-button-rounded p-button-info p-mr-2'
                    tooltip='Historial de cambios'
                    tooltipOptions={{ style: { width: '220px' } }}
                    rounded text raised onClick={() => router.push(`/requirements/history?id=${rowData._id}`)}
                    size='small'
                    style={{
                        margin: '3px',
                        color: 'red'
                    }}></Button>
            </div>
        )
    };

    return (
        <div className="grid">
            {showSuccessMessage && <Message
                style={{
                    border: 'solid #696cff',
                    borderWidth: '0 0 0 6px',
                    color: '#696cff',
                }}
                severity="success"
            />}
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
                        onClick={() => router.push(`/projects/user-project?id=${projectId}`)}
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
                    <h5 style={{
                        marginBottom: '10px',
                        fontSize: '22px',
                    }}>Requisitos del proyecto</h5>
                    <small id="username-help" style={{
                        fontSize: '0.85rem',
                    }}>
                        Gestiona los requisitos de tu proyecto
                    </small>
                    {/* Crear nuevo proyecto */}
                    <div className="col-12 lg:co-6 xl:col-3">
                        <div className="card mb-0 cursor-pointer shadow-5"
                            onClick={handleCreateNeWRequirement}
                            style={{
                                backgroundColor: 'var(--blue-900)',
                                transition: 'background-color 0.3s ease',
                                justifyContent: 'right',
                                width: '225px',
                                display: 'flex',
                                height: '3rem ',
                                marginLeft: '46rem',
                                position: 'absolute',
                                marginTop: '-5rem',
                                paddingBottom: '2.5rem',
                            }}

                        >
                            <div className="flex align-items-center justify-content-center" style={{
                                height: '1.5rem'
                            }}>
                                <div>
                                    <span className="block font-medium mb-3" style={{
                                        color: 'white',
                                        fontWeight: 'bold'
                                    }}>Crear nuevo requisito</span>
                                </div>
                                <div className="flex align-items-center justify-content-center  border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                                    <i className="pi pi-plus text-green-500"
                                        style={{
                                            fontSize: '1.7rem',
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
                    <div style={{
                        marginTop: '0.5rem',
                        marginBottom: '0.5rem',
                        fontSize: '1.2rem',
                        color: 'rgba(0,0,0,0.7)',
                    }}><span style={{
                        color: 'rgba(0,0,0,0.9)',
                        fontWeight: 'bold',
                        fontSize: '1rem',
                        fontStyle: 'italic'
                    }}>"{projectName}"</span></div>
                    {/* MOSTRAR REQUISITOS CREADOS DEL PROYECTO */}
                    <div className="card">
                        <div style={{
                            justifyContent: 'center',
                            textAlign: 'center',
                            fontWeight: 'bold',
                            paddingBottom: '1rem'
                        }}>Requisitos Funcionales</div>
                        <DataTable value={functionalRequirements}
                            emptyMessage='No se encontraron requisitos'
                        >
                            <Column field="requirementID" header="ID" />
                            <Column field="name" header="Nombre del Requisito" />
                            <Column field="priority" header="Prioridad" />
                            <Column field="state" header="Estado del Requisito" />
                            <Column field="" header="Acciones" body={actionRequirementTemplate} />
                        </DataTable>
                    </div>
                    <div className='card'>
                        <div style={{
                            justifyContent: 'center',
                            textAlign: 'center',
                            fontWeight: 'bold',
                            paddingBottom: '1rem'
                        }}>Requisitos No Funcionales</div>
                        <DataTable value={nonFunctionalRequirements}
                            emptyMessage='No se encontraron requisitos' >
                            <Column field="requirementID" header="ID" />
                            <Column field="qualityAttribute.name" header="Atributo de calidad" />
                            <Column field="priority" header="Prioridad" />
                            <Column field="state" header="Estado del Requisito" />
                            <Column field="" header="Acciones" body={actionRequirementTemplate} />
                        </DataTable>
                    </div>

                </div>
            </div>
            <Dialog header="Detalles del Requisito" visible={isModalVisible} style={{ width: '50vw' }} onHide={handleCloseModal}>
                {selectedRequirement && (
                    <div className="requirement-details-table">

                        <div className='requirement-row'>
                            <div className="requirement-label">ID:</div>
                            <div className="requirement-value">{selectedRequirement.requirementID}</div>
                        </div>

                        {selectedRequirement.type === 'Functional' && (
                            <div className="requirement-row">
                                <div className="requirement-label">Técnica de elicitación:</div>
                                <div className="requirement-value">{selectedRequirement.elicitationTechnique.name || ''}</div>
                            </div>
                        )}
                        {selectedRequirement.type === 'NonFunctional' && (
                            <div className="requirement-row">
                                <div className="requirement-label">Atributo de calidad/Categoría:</div>
                                <div className="requirement-value">{selectedRequirement.qualityAttribute.name}</div>
                            </div>
                        )}
                        {selectedRequirement.type === 'Functional' && (
                            <div className="requirement-row">
                                <div className="requirement-label">Nombre del requisito:</div>
                                <div className="requirement-value">{selectedRequirement.name}</div>
                            </div>
                        )}
                        <div className="requirement-row">
                            <div className="requirement-label">Descripción:</div>
                            <div className="requirement-value">{selectedRequirement.description || ''}</div>
                        </div>
                        <div className="requirement-row">
                            <div className="requirement-label">Prioridad:</div>
                            <div className="requirement-value">{selectedRequirement.priority || ''}</div>
                        </div>
                        {/*aqui va el texto separador */}

                        {/* <div className='requirement-row'>
                            <div className="requirement-label">ID:</div>
                            <div className="requirement-value">{selectedRequirement.requirementID}</div>
                        </div>
                        {selectedRequirement.type === 'Functional' && (
                            <div className="requirement-row">
                                <div className="requirement-label">Técnica de elicitación:</div>
                                <div className="requirement-value">{selectedRequirement.elicitationTechnique.name || ''}</div>
                            </div>
                        )}
                        {selectedRequirement.type === 'NonFunctional' && (
                            <div className="requirement-row">
                                <div className="requirement-label">Atributo de calidad/Categoría:</div>
                                <div className="requirement-value">{selectedRequirement.qualityAttribute.name}</div>
                            </div>
                        )}
                        {selectedRequirement.type === 'Functional' && (
                            <div className="requirement-row">
                                <div className="requirement-label">Nombre del requisito:</div>
                                <div className="requirement-value">{selectedRequirement.name}</div>
                            </div>
                        )}
                        <div className="requirement-row">
                            <div className="requirement-label">Descripción:</div>
                            <div className="requirement-value">{selectedRequirement.description || ''}</div>
                        </div>
                        <div className="requirement-row">
                            <div className="requirement-label">Prioridad:</div>
                            <div className="requirement-value">{selectedRequirement.priority || ''}</div>
                        </div> */}
                    </div>
                )}
            </Dialog>
        </div>
    );
};

export default Requirements;