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
    name: { value: string | null, matchMode: FilterMatchMode }
}


interface UserProjectsTableProps {
    projects: Project[];
    onDeleteProject: (projectId: string) => void;
}
const UserProjectsTable: React.FC<UserProjectsTableProps> = ({ projects, onDeleteProject }) => {
    const [filters, setFilters] = useState<CustomFilterMeta>({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        name: { value: null, matchMode: FilterMatchMode.CONTAINS },
    });
    const [globalFilterValue, setGlobalFilterValue] = useState<string>('');
    const toast = useRef<Toast>(null);
    const router = useRouter();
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
                { withCredentials: true }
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
                <Button icon='pi pi-trash' className='p-button-rounded p-button-info p-mr-2'
                    tooltip='Dar de baja el proyecto'
                    tooltipOptions={{ style: { width: '200px' } }}
                    rounded text raised onClick={() => confirm1(rowData._id)}
                    size='small'
                    style={{
                        margin: '3px',
                        color: 'red'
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

    const renderHeader = () => {
        return (
            <div className="flex justify-content-end">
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
            <DataTable value={projects}
                paginator
                rows={10}
                className='datatable-responsive'
                dataKey='id'
                filters={filters}
                filterDisplay='row'
                globalFilterFields={['name']}
                style={{ paddingTop: '1rem' }}
                header={header}

                emptyMessage="No se encontraron proyectos."
            >
                <Column field='nameProject' header='Nombre del proyecto' sortable
                ></Column>
                <Column field='created' header='Fecha de inicio' sortable
                    body={(rowData) => {
                        // Comprobar si endDate existe y es una fecha válida
                        const createdDate = rowData.created ? new Date(rowData.created).toLocaleDateString() : '-- / -- / --';
                        return createdDate;
                    }}
                ></Column>
                <Column field='endDate'
                    header='Fecha de finalización'
                    body={(rowData) => {
                        // Comprobar si endDate existe y es una fecha válida
                        const endDate = rowData.endDate ? new Date(rowData.endDate).toLocaleDateString() : '-- / -- / --';
                        return endDate;
                    }}
                    style={{
                        width: '10rem'

                    }}
                ></Column>
                <Column header='Acciones' body={actionProyectTemplate}
                    style={{
                        width: '13rem'

                    }}
                ></Column>
            </DataTable>
        </div>
    );
};

export default UserProjectsTable;