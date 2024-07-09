import React, {useState, useEffect} from 'react';
import { DataTable} from 'primereact/datatable';
import { Column } from 'primereact/column';
import api from '../../../../../api';
import {getToken} from '../../../../../utils/helper';
import { Button } from 'primereact/button';

const UserProjectsTable = ()=>{
    const [projects, setProjects]= useState([]);

    useEffect(() =>{
        const fetchProjects =async ()=>{
            try {
                const token= getToken();
                if (!token) {
                    throw new Error("Token not found");
                    
                }
                const response = await api.get('projects/user', 
                {withCredentials:true});
                setProjects(response.data);
            } catch (error) {
                console.error('Error:',error);
            }
        };
        fetchProjects();

    },[]);

    //ACCIONES DE PROYECTO
    const actionProyectTemplate =(rowData: any)=>{
        return(
            <div className='actions'>
                <Button icon='pi pi-eye' className='p-button-rounded p-button-info' onClick={()=> (rowData)} style={{
                width:'1.5rem',
                height:'1rem',
                margin:'3px',
                borderColor: 'var(--green-600)',
                backgroundColor: 'var(--green-600)'
            }}></Button>
                <Button icon='pi pi-pencil' className='p-button-rounded p-button-info p-mr-2' style={{
                width:'1.5rem',
                height:'1rem',
                margin:'3px',
                borderColor: 'var(--blue-600)',
                backgroundColor: 'var(--blue-600)'
            }}></Button>
                <Button icon='pi pi-trash' className='p-button-rounded p-button-info p-mr-2' style={{
                width:'1.5rem',
                height:'1rem',
                margin:'3px',
                borderColor: 'var(--red-600)',
                backgroundColor: 'var(--red-500)'
            }}></Button>
            </div>
        )
    }

    return(
        <DataTable value={projects} paginator rows={10} className='datatable-responsive'
        style={{
            paddingTop:'1rem'
        }}
        >
            <Column field='name' header='Nombre' sortable 
            ></Column>
            <Column field='created' header='Fecha de inicio' sortable body={(rowData)=> new Date(rowData.created).toLocaleDateString()}
            style={{
                width:'10rem'

            }}
            ></Column>
            <Column field='endDate' header='Fecha de finalización' body={(rowData)=> new Date(rowData.endDate).toLocaleDateString()}
            style={{
                width:'10rem'

            }}
            ></Column>
            <Column header='Acciones' body={actionProyectTemplate}
            style={{
                width:'10rem'

            }}
            ></Column>
        </DataTable>
    );
};

export default UserProjectsTable;