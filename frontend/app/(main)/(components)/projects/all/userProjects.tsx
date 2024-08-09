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
interface Project {
    _id: string,
    nameProject: string,
    objGeneral: string,
    objEspecific: string,
    created: Date,
    endDate: Date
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
    const [startDate, setStartDate] = useState<Date |null>(null);
    const [endDate, setEndDate] = useState<Date |null>(null);
    const [filteredProjects, setFilteredProjects]= useState<Project[]>(projects);
    const toast = useRef<Toast>(null);
    const router = useRouter();
    useEffect(() => {
        setFilteredProjects(projects);
    }, [projects]);
    //Ver proyecto
    const handleViewProject = (_id: string) => {
        router.push(`/projects/user-project?id=${_id}`);
    }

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

    //ACCIONES DE PROYECTO
    const actionProyectTemplate = (rowData: Project) => {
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
                
                {/* <Button icon='pi pi-file-pdf' className='p-button-rounded p-button-info p-mr-2'
                    tooltip='Generar Documento ERS'
                    tooltipOptions={{ style: { width: '220px' } }}
                    rounded text raised onClick={() => confirm1(rowData._id)}
                    size='small'
                    style={{
                        margin: '3px',
                        color: 'red'
                    }}></Button> */}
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
    const handleSearch = ()=>{
        if(startDate && endDate){
            const start = new Date(startDate);
            const end = new Date(endDate);

            const filtered = projects.filter(project =>{
                const createdDate = new Date(project.created);
                return createdDate >= start && createdDate <= end;
            });

            setFilteredProjects(filtered);
        }else{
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
                        <Calendar id="startDate" value={startDate} onChange={(e) => setStartDate(e.value||null)} dateFormat="dd/mm/yy" />
                        <label htmlFor="startDate" style={{                            
                        }}>Fecha de inicio</label>
                    </span>
                    <span className="p-float-label" 
                    style={{ 
                        marginRight: '1rem',
                        width: '7.75rem' 
                        }}>
                        <Calendar id="endDate" value={endDate} onChange={(e) => setEndDate(e.value||null)} dateFormat="dd/mm/yy" />
                        <label htmlFor="endDate">Fecha final</label>
                    </span>
                    <Button label="Filtrar" icon="pi pi-filter" onClick={handleSearch} style={{
                        backgroundColor: 'var(--surface-900)',
                        border: 'none',
                    }}/>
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