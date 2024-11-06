'use client'
import { Card } from "primereact/card";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import api from "../../../../../api";
import { getToken } from '../../../../../utils/helper';
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "primereact/button";
import { Tooltip } from 'primereact/tooltip';
import { Tag } from 'primereact/tag';

interface Requirement {
    id: string;
    name: string;
    description: string;
    priority: string;
    state: string;
    requirementID: string;
    elicitationTechnique: {
        name: string;
        documents?: string[];
    };
    qualityAttribute: { name: string };
    observation: string;
    type: string;
    versionNumber?: number;
    versionHistory: string[];
    projectId: string;
}

const historyVersions = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const requirementID = searchParams.get('id');
    const [currentRequirement, setCurrentRequirement] = useState<Requirement | null>(null);
    const [versions, setVersions] = useState<Requirement[]>([]);

    const fecthVersions = async () => {
        try {
            const token = getToken();
            if (!token) {
                console.log('Token not found');
                return;
            }
            const response = await api.get(`/requirements/versions/${requirementID}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            const versions = response.data.versions;
            const current = versions[0]; //version actual
            const history = versions.slice(1); //historial
            setCurrentRequirement(current);
            console.log('currentREQ:', current);
            setVersions(history);
        } catch (error) {
            console.error('Error fetching versions:', error);
        }
    };
    useEffect(() => {
        fecthVersions();
    }, [requirementID]);

    // const renderDocuments = (documents: string[] | undefined) => {
    //     if (!documents) return null;
    //     return documents?.map((doc, index) => (
    //         <a href={doc} key={index} target="_blank" rel="noopener noreferrer" style={{ marginRight: '10px' }}>
    //             <i className="pi pi-file-pdf" style={{ fontSize: '1.5em', marginRight: '5px' }}></i>

    //         </a>
    //     ));
    // };
    const renderDocuments = (documents: string[] | undefined) => {
        if (!documents) return null;
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
        return documents?.map((doc, index) => (
            <a href={`${backendUrl}${doc}`} key={index} target="_blank" rel="noopener noreferrer" style={{ marginRight: '10px' }}>
                <i className="pi pi-file-pdf" style={{ fontSize: '1.5em', marginRight: '5px' }}></i>

            </a>
        ));
    };
    return (

        <div className="card" style={{
            marginTop: '-0.75rem',
            marginLeft: '-10rem',
        }}>
            <Tooltip target=".custom-target-icon" />
            <div
                className='custom-target-icon'
                onClick={() => router.push(`/requirements/project-requirement?id=${currentRequirement?.projectId}`)}
                data-pr-tooltip='Regresar a mis requisitos'
                data-pr-position="mouse"

                style={{
                    display: 'inline-flex',
                    position: 'relative',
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
            {currentRequirement && (
                <Card className='shadow-4' title={`Versión Actual v0.${currentRequirement.versionHistory.length + 1}`}>
                    <div>

                        <p><strong>ID:</strong> {currentRequirement.requirementID}</p>
                        {currentRequirement.type === 'Functional' && (
                            <p><strong>Nombre:</strong> {currentRequirement.name}</p>
                        )}
                        {currentRequirement.type === 'NonFunctional' && (
                            <p><strong>Atributo de calidad/Categoría:</strong> {currentRequirement.qualityAttribute.name}</p>
                        )}
                        <p><strong>Descripción:</strong> {currentRequirement.description}</p>
                        <p><strong>Prioridad:</strong> {currentRequirement.priority}</p>
                        <p><strong>Estado:</strong> {currentRequirement.state}</p>
                        {currentRequirement.type === 'Functional' && (
                            <p><strong>Técnica de Elicitación:</strong> {currentRequirement.elicitationTechnique.name}</p>
                        )}
                        {currentRequirement.observation && (
                            <p><strong>Observación:</strong> {currentRequirement.observation}</p>)}
                        {  currentRequirement.type === 'Functional' && currentRequirement.elicitationTechnique.documents && (
                            <div><strong>Documento de elicitación:</strong> {renderDocuments(currentRequirement.elicitationTechnique.documents)}</div>
                        )}
                    </div>
                </Card>
            )}
            <h3>Historial de Versiones</h3>
            <DataTable value={versions} paginator rows={10} sortField="version" sortOrder={-1} emptyMessage='No se han encontrado versiones para este requisito'>
                <Column field="versionNumber" header="Versión" />
                <Column field="data.description" header="Descripción" />
                <Column field="data.priority" header="Prioridad" />
                <Column field="data.state" header="Estado" />
                {currentRequirement?.type === 'Functional' && (
                    <Column field="data.elicitationTechnique.name" header="Técnica de Elicitación" />
                )}
                {currentRequirement?.type === 'NonFunctional' && (
                    <Column field="data.qualityAttribute.name" header="Atributo de calidad" />
                )}
                <Column field="observation" header="Observación" />
                {/* <Column
                    header="Documentos"
                    body={(rowData) => renderDocuments(rowData.elicitationTechnique.documents)}
                /> */}

            </DataTable>
        </div>
    )
}

export default historyVersions;