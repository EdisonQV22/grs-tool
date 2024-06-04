'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { Message } from 'primereact/message';
import api from '../../../../../api';
import { on } from 'events';
import {getToken} from '../../../../../utils/helper';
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
const CreateNewProject = () => {
    const [date, setDate] = useState<null | { name: string; code: string }>(null);
    const [dropdownItem, setDropdownItem] = useState<null | { name: string; code: string }>(null);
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
    const handleSubmit = async () => {
        try {
            const token = getToken()
            console.log('token:',token)
            if (!token) {
                throw new Error('Token not found');
            }
            await api.post('/projects/create', {
                projectName,
                objGeneral,
                objSpecific,
                created,
                endDate,
            },
            {
               withCredentials: true,
            });
            setShowSuccessMessage(true);
            setTimeout (() => {
                setShowSuccessMessage(false);
                
            },(3000));
        } catch (error) {
            console.error('Create project error:', error);
        }
    }

    return (
        <div className="grid">
            {showSuccessMessage && <Message 
                style={{
                border: 'solid #696cff',
                borderWidth: '0 0 0 6px',
                color: '#696cff',
                }}
                severity="success"
                content= {content}
            />}
            <div className="col-12">
                <div className="card">
                    <h5>Detalles del proyecto</h5>
                    <div className="p-fluid formgrid grid">
                        <div className="field col-12">
                            <label htmlFor="nameProject" 
                            style={{
                                fontWeight: 'bold',
                                fontSize: '16px',
                            }}
                            >Nombre:</label>
                            <InputText 
                            id="nameProject" 
                            type="text" 
                            value={projectName}
                            onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div className="field col-12">
                            <label htmlFor="address"
                            style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                            }}>Objetivo General:</label>
                            <InputTextarea 
                            id="address" 
                            rows={4}
                            value={objGeneral}
                            onChange={(e) => setObjGeneral(e.target.value)}
                            />
                        </div>
                        <div className="field col-12 ">
                            <label htmlFor="city"
                            style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                            }}>Objetivo(s) específico(s):</label>
                            <InputTextarea 
                            id="city" 
                            rows={4}
                            value={objSpecific}
                            onChange={(e) => setObjSpecific(e.target.value)}
                            />
                        </div>
                        <div className="field col-4 ">
                            <label htmlFor="city"
                            style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                            }}>Fecha inicio:</label>
                            <Calendar 
                            id="buttondisplay" 
                            value= {created} 
                            onChange={handleDateChange} showIcon />
                        </div>
                        <div className="field col-4 ">
                            <label htmlFor="city"
                            style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                            }}>Fecha fin:</label>
                            <Calendar 
                            id="buttondisplay" 
                            value={endDate} 
                            onChange={handleEndDateChange} showIcon />
                        </div>
                                <Button label="Crear proyecto" 
                                onClick={handleSubmit}
                                style={{
                                    border: '0.75px solid #424242',
                                borderRadius: '10px',
                                fontSize: '16px',
                                fontFamily: '"Poppins", sans-serif',
                                alignItems: 'center',
                                width:'22%',
                                height:'2.5rem',
                                color: '#ffffff ',
                                backgroundColor: '#1C4587',
                                display: 'flex', // Agregar flexbox
                                justifyContent: 'center', // Centrar horizontalmente
                                alignContent: 'center', // Centrar verticalmente
                                margin: 'auto' // Centrar respecto a su contenedor padre
                                }
                                } />
                    </div>
                    
                </div>
            </div>
        </div>
    );
};

export default CreateNewProject;
