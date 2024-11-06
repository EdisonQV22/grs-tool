'use client'
import React, { useState, useEffect, useRef } from 'react';
import { DataTable, DataTableFilterMeta } from 'primereact/datatable';
import { Column } from 'primereact/column';
import api from '../../../../../api';
import { getToken } from '../../../../../utils/helper';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { InputText } from 'primereact/inputtext';
import { FilterMatchMode } from 'primereact/api';
import { useRouter } from 'next/navigation';
import { Calendar } from 'primereact/calendar';
import { Dialog } from 'primereact/dialog';
import TemplateIEEE830 from '../../documents-ers/templateIEEE830';
import TemplateISOIEC29148 from '../../documents-ers/templateISO_IEC29148'
import { PDFDownloadLink } from '@react-pdf/renderer';
import { PDFViewer } from '@react-pdf/renderer';
interface Project {
    _id: string,
    nameProject: string,
    objGeneral: string,
    objSpecific: string,
    created: Date,
    endDate: Date,
    requirements: Requirement[],
    actors: Actor[],
    perspective: string,
    functions: string[],
    limitations: string[],
}


interface ProjectData {
    _id: string;
    nameProject: string;
    objGeneral: string;
    objSpecific: string;
    created: Date;
    endDate: Date;
    user: string;
    actors: Actor[];
    requirements: Requirement[];
    perspective: string;
    functions: string[];
    limitations: string[];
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

interface CustomFilterMeta extends DataTableFilterMeta {
    global: { value: string | null, matchMode: FilterMatchMode },
    nameProject: { value: string | null, matchMode: FilterMatchMode }
}


interface UserProjectsTableProps {
    projects: Project[];
    onDeleteProject: (projectId: string) => void;
}
const UserProjectsTable: React.FC<UserProjectsTableProps> = ({ projects, onDeleteProject }) => {
    const [filters, setFilters] = useState<CustomFilterMeta>({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        nameProject: { value: null, matchMode: FilterMatchMode.CONTAINS },
    });
    const [globalFilterValue, setGlobalFilterValue] = useState<string>('');
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);
    const [documentType, setDocumentType] = useState<string>('');
    const [isDialogVisible, setIsDialogVisible] = useState(false);
    const [isPreviewModalVisible, setIsPreviewModalVisible] = useState(false);
    const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
    const [showPDFPreview, setShowPDFPreview] = useState(false);
    const [userData, setUserData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
    });
    const toast = useRef<Toast>(null);
    const router = useRouter();
    useEffect(() => {
        setFilteredProjects(projects);
    }, [projects]);
    //Ver proyecto
    const handleViewProject = (_id: string) => {
        router.push(`/projects/user-project?id=${_id}`);
    }
    //obtener datos del usuario
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const fecthUserData = async () => {
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            const response = await api.get('/users/user-profile', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setUserData(response.data);
            const userData = response.data;
            setFirstName(userData.firstName);
            setLastName(userData.lastName);
            setEmail(userData.email);
            setPhone(userData.phone);
        } catch (error) {
            console.error('Profile user error:', error);
        }
    };

    useEffect(() => {
        fecthUserData();
    }, []);
    //Dar de baja proyecto
    const deleteProject = async (_id: string) => {
        try {
            const token = getToken();
            if (!token) {
                throw new Error("Token not found");
            }
            await api.delete(`projects/delete/${_id}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            onDeleteProject(_id);
            toast.current?.show({ severity: 'info', summary: '', detail: 'Proyecto dado de baja', life: 3000 })

        } catch (error) {

        }
    }

    const validateDocumentRequirements = (project: ProjectData) => {
        const missingRequirements = [];
    
        if (project.requirements.length === 0) {
            missingRequirements.push("requisitos funcionales y no funcionales");
        }
        if (project.actors.length === 0) {
            missingRequirements.push("actores");
        }
        if (project.perspective.trim() === '') {
            missingRequirements.push("perspectiva");
        }
        if (project.functions.length === 0) {
            missingRequirements.push("funciones");
        }
        if (project.limitations.length === 0) {
            missingRequirements.push("limitaciones");
        }
    
        return {
            isGenerable: missingRequirements.length === 0,
            message: missingRequirements.length > 0 ? `Faltan: ${missingRequirements.join(', ')}` : ''
        };
    };
    
    
    const isDocumentGenerable = (project: ProjectData) => {
        return (
            project.requirements.length > 0 &&
            project.actors.length > 0 &&
            project.perspective.trim() !== '' &&
            project.functions.length > 0 &&
            project.limitations.length > 0
        );
    };
    

    const accept = () => {
        toast.current?.show({ severity: 'info', summary: '', detail: 'Proyecto dado de baja exitosamente', life: 3000 })
    }
    const reject = () => {
        toast.current?.show({ severity: 'warn', summary: 'Dar de baja', detail: 'Se ha cancelado la operación', life: 3000 })
    }

    const confirm1 = (_id: string) => {
        confirmDialog({
            message: '¿Estas seguro de dar de baja el proyecto?',
            header: 'Dar de baja proyecto',
            icon: 'pi pi-info-circle',
            //defaultFocus: 'reject',
            acceptClassName: 'p-button-danger',
            acceptLabel: 'Si',
            rejectLabel: 'No',
            accept: () => deleteProject(_id),
            reject
        })
    }
    //Generar documentos ERS
    const handleGenerateDocument = async (project: Project) => {
        const hasRequirements = project.requirements && project.requirements.length > 0;
        const hasActors = project.actors && project.actors.length > 0;
        const hasPerspective = project.perspective.trim() !== '';
        const hasFunctions = project.functions && project.functions.length > 0;
        const hasLimitations = project.limitations && project.limitations.length > 0;
    
        if (!hasRequirements || !hasActors || !hasPerspective || !hasFunctions || !hasLimitations) {
            // Mostrar el mensaje de alerta
            toast.current?.show({
                severity: 'warn',
                summary: 'No se puede generar el documento',
                detail: 'Asegúrate de que existan requisitos funcionales, no funcionales, actores, perspectiva, funciones y limitaciones.',
                life: 5000
            });
            return; // No proceder si no se cumplen los requisitos
        }
        try {
            const token = getToken();
            if (!token) {
                throw new Error("Token not found");
            }
            const response = await api.get<ProjectData>(`projects/${project._id}/requirements`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            setSelectedProject(response.data);
            setIsDialogVisible(true);
        } catch (error) {

        }


    }
    const [isPreviewVisible, setIsPreviewVisible] = useState(false);
    const handleDocumentTypeSelection = (type: string) => {
        setDocumentType(type);
        setIsPreviewModalVisible(true);  // Mostrar el modal de previsualización
    }

    const closePreviewModal = () => {
        setIsPreviewModalVisible(false);
    }

    const generateDocument = () => {
        if (documentType && selectedProject) {
            setIsDialogVisible(false);
            setIsPreviewVisible(true);
            // toast.current?.show({ severity: 'info', summary: '', detail: `Documento ERS (${documentType}) generado`, life: 3000 });
            // setIsDialogVisible(false);
        } else {
            toast.current?.show({ severity: 'warn', summary: '', detail: 'Debes seleccionar un tipo de documento', life: 3000 });
        }
    }
    //ACCIONES DE PROYECTO
    const actionProyectTemplate = (rowData: Project) => {
        const validation = selectedProject ? validateDocumentRequirements(selectedProject) : { isGenerable: false, message: '' };
        return (
            <div className='actions'>

                <Button icon='pi pi-eye' className='p-button-rounded p-button-info'
                    tooltip='Ver detalles del proyecto'
                    tooltipOptions={{ style: { width: '210px' } }}
                    onClick={() => handleViewProject(rowData._id)}
                    rounded text raised
                    size='small'
                    style={{
                        color: 'var(--green-600)',
                        margin: '5px'
                    }}></Button>
                <Button icon='pi pi-users' className='p-button-rounded p-button-info p-mr-2'
                    tooltip='Miembros del proyecto'
                    tooltipOptions={{ style: { width: '200px' } }}
                    onClick={() => router.push('/projects/members?id=' + rowData._id)}
                    rounded text raised
                    size='small'
                    style={{
                        margin: '5px'
                    }}></Button>

                <Button icon='pi pi-file-pdf' className='p-button-rounded p-button-info p-mr-2'
                    tooltip='Generar Documento ERS'
                    tooltipOptions={{ style: { width: '220px' } }}
                    rounded
                    text
                    raised
                    onClick={() => handleGenerateDocument(rowData)}
                    size='small'
                    style={{
                        margin: '3px',
                        color: 'red'
                    }}
                    ></Button>
                    <Toast ref={toast} position="top-center" />
                <Button icon='pi pi-trash' className='p-button-rounded p-button-info p-mr-2'
                    tooltip='Dar de baja el proyecto'
                    tooltipOptions={{ style: { width: '200px' } }}
                    rounded text raised onClick={() => confirm1(rowData._id)}
                    size='small'
                    style={{
                        margin: '3px',
                        color: 'black'
                    }}></Button>
            </div>
        )
    };

    const onGlobalFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        let _filters = { ...filters };
        _filters['global'].value = value;
        setFilters(_filters);
        setGlobalFilterValue(value);
        console.log('filters value: ', value);
        console.log('update value: ', _filters);
    };
    const handleSearch = () => {
        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);

            const filtered = projects.filter(project => {
                const createdDate = new Date(project.created);
                return createdDate >= start && createdDate <= end;
            });

            setFilteredProjects(filtered);
        } else {
            setFilteredProjects(projects);
        }
    }

    const renderHeader = () => {
        return (
            <div className="flex" style={{
                justifyContent: 'space-between', alignItems: 'center'
            }}>
                <div className="" style={{
                    display: 'flex', alignItems: 'center'
                }}>
                    <span className="p-float-label"
                        style={{
                            marginRight: '1rem',
                            width: '8.45rem',
                        }}>
                        <Calendar id="startDate" value={startDate} onChange={(e) => setStartDate(e.value || null)} dateFormat="dd/mm/yy" />
                        <label htmlFor="startDate" style={{
                        }}>Fecha de inicio</label>
                    </span>
                    <span className="p-float-label"
                        style={{
                            marginRight: '1rem',
                            width: '7.75rem'
                        }}>
                        <Calendar id="endDate" value={endDate} onChange={(e) => setEndDate(e.value || null)} dateFormat="dd/mm/yy" />
                        <label htmlFor="endDate">Fecha final</label>
                    </span>
                    <Button label="Filtrar" icon="pi pi-filter" onClick={handleSearch} style={{
                        backgroundColor: 'var(--surface-900)',
                        border: 'none',
                    }} />
                </div>
                <span className="p-input-icon-left">
                    <i className="pi pi-search" />
                    <InputText value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Buscar proyecto" />
                </span>

            </div>
        );
    };

    const header = renderHeader();

    return (
        <div>
            <Toast ref={toast}></Toast>
            <ConfirmDialog />
            <Dialog header="Selecciona el tipo de documento ERS" visible={isDialogVisible} style={{ width: '30vw' }} modal onHide={() => setIsDialogVisible(false)}>
                <div style={{
                    alignContent: 'center',
                    display: 'flex',
                    justifyContent: 'center',
                }}>
                    <Button label="IEEE 830" onClick={() => handleDocumentTypeSelection('Formato IEEE 830')} className={documentType === 'Formato IEEE 830' ? 'p-button-success' : ''} style={{
                        marginRight: '10px',
                        backgroundColor: 'var(--green-600)',
                        border: 'none',
                    }} />
                    <Button label="ISO/IEC 29148" onClick={() => handleDocumentTypeSelection('Formato ISO/IEC 29148')} className={documentType === 'ISO/IEC 29148' ? 'p-button-success' : ''}
                        style={{
                            backgroundColor: 'var(--green-600)',
                            border: 'none',
                        }} />
                </div>
            </Dialog>
            {/* Previsualización del PDF */}
            {/* Modal de previsualización del PDF */}
            <Dialog header="Previsualización del Documento" visible={isPreviewModalVisible} style={{ width: '80vw', height: '80vh' }} modal onHide={closePreviewModal}>
                {selectedProject && documentType === 'Formato IEEE 830' && (
                    <PDFViewer style={{ width: '100%', height: '100%' }}>
                        <TemplateIEEE830 projectData={selectedProject} userData={userData} />
                    </PDFViewer>
                )}
                {selectedProject && documentType === 'Formato ISO/IEC 29148' && (
                    <PDFViewer style={{ width: '100%', height: '100%' }}>
                        <TemplateISOIEC29148 projectData={selectedProject} userData={userData} />
                    </PDFViewer>
                )}
                <div style={{ marginTop: '10px', textAlign: 'center' }}>
                    {documentType === 'Formato IEEE 830' && selectedProject && (
                        <PDFDownloadLink className='p-button pi pi-file-pdf'
                            document={<TemplateIEEE830 projectData={selectedProject} userData={userData} />}
                            fileName="ERS_IEEE830.pdf"
                            download="ERS_IEEE830.pdf"
                            style={{
                                backgroundColor: 'var(--red-600)',
                                border: 'none',
                                fontWeight: 'bold',
                                fontFamily: 'Roboto sans-serif',
                            }}
                        >
                            {({ blob, url, loading, error }) =>
                                loading ? "Generando documento..." : "Descargar PDF"
                            }
                        </PDFDownloadLink>
                    )}
                    {documentType === 'Formato ISO/IEC 29148' && selectedProject && (
                        <PDFDownloadLink className='p-button pi pi-file-pdf'
                            style={{
                                backgroundColor: 'var(--red-600)',
                                border: 'none',
                                fontWeight: 'bold',
                                fontFamily: 'Roboto sans-serif',
                            }}
                            document={<TemplateISOIEC29148 projectData={selectedProject} userData={userData} />}
                            fileName="ERS_ISO/IEC_29148.pdf"
                            download="ERS_ISO/IEC_29148.pdf"
                        >
                            {({ blob, url, loading, error }) =>
                                loading ? "Generando documento..." : "Descargar PDF"
                            }
                        </PDFDownloadLink>
                    )}
                </div>
            </Dialog>
            <div style={{
                fontSize: '1.15rem',
                marginTop: '1rem',
                marginLeft: '1rem',
                fontWeight: 'bold',
                marginBottom: '-0.75rem'
            }}>Filtrar por fechas</div>
            <DataTable value={filteredProjects}
                paginator
                rows={10}
                className='datatable-responsive'
                dataKey='id'
                filters={filters}
                filterDisplay='row'
                globalFilterFields={['nameProject']}
                style={{ paddingTop: '1rem' }}
                header={header}

                emptyMessage="No se encontraron proyectos."
            >
                <Column field='nameProject' header='Nombre del proyecto' sortable
                ></Column>
                <Column field='created' header='Fecha de inicio'
                    body={(rowData) => {
                        const createdDate = rowData.created ? new Date(rowData.created).toLocaleDateString('en-CA') : '-- / -- / --';
                        return createdDate;
                    }}
                ></Column>
                <Column field='endDate'
                    header='Fecha de finalización'
                    body={(rowData) => {
                        // Comprobar si endDate existe y es una fecha válida
                        const endDate = rowData.endDate ? new Date(rowData.endDate).toLocaleDateString('en-CA') : '-- / -- / --';
                        return endDate;
                    }}
                    style={{
                        width: '10rem'

                    }}
                ></Column>
                <Column header='Acciones' body={actionProyectTemplate}
                    style={{
                        width: '16rem',
                    }}
                ></Column>
            </DataTable>
        </div>
    );
};

export default UserProjectsTable;