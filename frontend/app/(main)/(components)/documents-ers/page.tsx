'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import api from '../../../../api';
import { on } from 'events';
import { getToken } from '../../../../utils/helper';
import { useRouter } from 'next/navigation';

import { AutoComplete } from 'primereact/autocomplete';
interface DropdownItem {
    name: string;
    code: string;
}

const content = (
    <div className="flex flex-row-reverse flex-flex-wrap-reverse">
        <div className="flex align-items-center justify-content-center">
            <img alt="logo" src="https://primefaces.org/cdn/primereact/images/logo.png" width="32" />
            <div className="ml-2">Proyecto creado correctamente</div>
        </div>
    </div>
);
const Reports = () => {
    const [projectId, setProjectId] = useState('');
    const router = useRouter();
    const [date, setDate] = useState<null | { name: string; code: string }>(null);
    const [dropdownItem, setDropdownItem] = useState<null | { name: string; code: string }>(null);
    const [selectedProject, setSelectedEmail] = useState('');
    const [suggestions, setSuggestions] = useState<DropdownItem[]>([]);
    const dropdownItems = useMemo(
        () => [
            { name: 'Option 1', code: 'Option 1' },
            { name: 'Option 2', code: 'Option 2' },
            { name: 'Option 3', code: 'Option 3' }
        ],
        []
    );

    useEffect(() => {
        setDropdownItem(dropdownItems[0]);
    }, [dropdownItems]);
    const [projectName, setName] = useState('');
    const [objGeneral, setObjGeneral] = useState('');
    const [objSpecific, setObjSpecific] = useState('');
    const [created, setCreated] = useState<Date | undefined>(undefined);
    const [endDate, setEndDate] = useState<Date | undefined>(undefined);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const handleDateChange = (e: any) => {
        const selectedDate = e.value as Date;
        setCreated(selectedDate);
    }
    const handleEndDateChange = (e: any) => {
        const selectedDate = e.value as Date;
        setEndDate(selectedDate);
    }
    const handleGeneratePDF = async () => {
        try {
            const token = getToken();
            console.log('token:', token)
            if (!token) {
                throw new Error('Token not found');
            }
            await api.post('/generate-pdf/create', {
                params: { projectId },
                responseType: 'blob'
            },
                {
                    withCredentials: true,
                });

            const url = window.URL.createObjectURL(new Blob([Response.data]));
            const a = document.createElement('a');
            a.href = url;
            setShowSuccessMessage(true);
            setTimeout(() => {
                setShowSuccessMessage(false);

            }, (3000));
        } catch (error) {
            console.error('Create requirement error:', error);
        }
    }

    return (
        <div className="grid">
            {showSuccessMessage && (
                <Message
                    style={{
                        border: 'solid #696cff',
                        borderWidth: '0 0 0 6px',
                        color: '#696cff',
                    }}
                    severity="success"
                    content={content}
                />
            )}
            <div className="col-12" style={{ marginLeft: '-10px' }}>
                <div className="card" style={{ marginTop: '-30px', marginLeft: '-150px' }}>
                    <h5 style={{ marginBottom: '10px', fontSize: '30px' }}>Informes</h5>
                    <small id="username-help" style={{ fontStyle: 'italic', fontSize: '0.9rem' }}>
                        Gestiona los informes de tus proyectos
                    </small>
                    {/* Crear nuevo proyecto */}
                    <div className="col-12 lg:co-6 xl:col-3">
                        <div
                            className="card mb-0 cursor-pointer shadow-5"
                            onClick={() => router.push('/projects/newproject')}
                            style={{
                                backgroundColor: 'var(--blue-100)',
                                transition: 'background-color 0.3s ease',
                                justifyContent: 'right',
                                width: '225px',
                                display: 'flex',
                                height: '3rem',
                                marginLeft: '46rem',
                                position: 'absolute',
                                marginTop: '-5rem',
                                paddingBottom: '2.5rem',
                            }}
                        >
                            <div className="flex align-items-center justify-content-center" style={{ height: '1.5rem' }}>
                                <div>
                                    <span className="block text-900 font-medium mb-3">Generar nuevo informe</span>
                                </div>
                                <div
                                    className="flex align-items-center justify-content-center bg-blue-100 border-round"
                                    style={{ width: '2.5rem', height: '2.5rem' }}
                                >
                                    <i
                                        className="pi pi-plus text-green-500"
                                        style={{
                                            fontSize: '1.7rem',
                                            alignContent: 'center',
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap" style={{ paddingTop: '0.5rem' }}></div>
                    {/* <UserProjectsTable></UserProjectsTable> */}
                    <div className='field'>
                        <input
                            type="text"
                            value={projectId}
                            onChange={(e) => setProjectId(e.target.value)}
                            placeholder="Ingrese el nombre del proyecto"
                        />
                        <Button onClick={handleGeneratePDF}>Generar Documento ERS</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;