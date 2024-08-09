'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Calendar } from 'primereact/calendar';
import api from '../../../../../api';
import { getToken } from '../../../../../utils/helper';
import { useRouter } from 'next/navigation';
import { Toast } from 'primereact/toast';
import { Tooltip } from 'primereact/tooltip';
import { addLocale } from 'primereact/api';
import { Nullable } from 'primereact/ts-helpers';

interface DropdownItem {
    name: string;
    code: string;
}
interface CreateNewProjectProps {
    onCancel: () => void; //Para cancelar y cerrar el modal
    onProjectCreated: ()=> void; //Para indicar que se ha creado el proyecto correctamente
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
const CreateNewProject: React.FC<CreateNewProjectProps> = ({ onCancel, onProjectCreated }) => {
    const [projectName, setName] = useState('');
    const [objGeneral, setObjGeneral] = useState('');
    const [objSpecific, setObjSpecific] = useState('');
    const [created, setCreated] = useState<Date | undefined>(undefined);
    const [endDate, setEndDate] = useState<Date | undefined>(undefined);
    const [errorMessage, setErrorMessage] = useState('');

    const handleDateChange = (e: any) => {
        const selectedDate = e.value as Date;
        setCreated(selectedDate);
    }
    const handleEndDateChange = (e: any) => {
        const selectedDate = e.value as Date;
        setEndDate(selectedDate);
    }

    const handleSubmit = async () => {
        if(!projectName || !objGeneral || !objSpecific || !created || !endDate){
            setErrorMessage('Este campo es obligatorio');
            return;
        }
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            await api.post('/projects/create', {
                nameProject: projectName,
                objGeneral,
                objSpecific,
                created,
                endDate,
            },
                {
                    headers:{
                        'Authorization': `Bearer ${token}`
                    }
                });
            onProjectCreated();
            onCancel();
        } catch (error) {
            console.error('Create project error:', error);
        }
    }

    return (
        <div className="grid">
            <div className="col-6" style={{
                width: '47rem',
                marginBottom: '-50px'
            }}>
                <div className="card">
                    <h5>Detalles del proyecto</h5>
                    <div className="p-fluid formgrid grid">
                        <div className="field col-12">
                            <label htmlFor="nameProject"
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                }}
                            >Nombre:<sup style={{
                                color: 'red'
                            }}>*</sup>{errorMessage && (
                                <div 
                                style={{ 
                                    color: 'red',
                                    fontWeight:'normal', 
                                    display:'inline-flex',
                                    position:'relative',
                                    marginLeft:'10px',
                                    }}>
                                    {errorMessage}
                                </div>
                            )} </label>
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
                                }}>Objetivo General:<sup style={{
                                    color: 'red'
                                }}>*</sup>
                                {errorMessage && (
                                <div 
                                style={{ 
                                    color: 'red',
                                    fontWeight:'normal', 
                                    display:'inline-flex',
                                    position:'relative',
                                    marginLeft:'10px',
                                    }}>
                                    {errorMessage}
                                </div>
                            )} 
                                </label>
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
                                }}>Objetivo(s) específico(s):<sup style={{
                                    color: 'red'
                                }}>*</sup>
                                {errorMessage && (
                                <div 
                                style={{ 
                                    color: 'red',
                                    fontWeight:'normal', 
                                    display:'inline-flex',
                                    position:'relative',
                                    marginLeft:'10px',
                                    }}>
                                    {errorMessage}
                                </div>
                            )} 
                                </label>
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
                                }}>Fecha inicio:<sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div 
                                    style={{ 
                                        color: 'red',
                                        fontWeight:'normal', 
                                        display:'inline-flex',
                                        position:'relative',
                                        marginLeft:'10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )}</label>
                            <Calendar
                                id="buttondisplay"
                                locale='es'
                                value={created}
                                onChange={handleDateChange} showIcon 
                                style={{
                                    width: '11rem'
                                }}
                                />
                        </div>
                        <div className="field col-4 ">
                            <label
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                }}>Fecha fin:<sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div 
                                    style={{ 
                                        color: 'red',
                                        fontWeight:'normal', 
                                        display:'inline-flex',
                                        position:'relative',
                                        marginLeft:'10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )}</label>
                            <Calendar
                                id="buttondisplay"
                                locale='es'
                                value={endDate}
                                onChange={handleEndDateChange} showIcon 
                                style={{
                                    width: '11rem'
                                }}
                                />
                        </div>
                    </div>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center', // Centra horizontalmente
                        alignItems: 'center', // Centra verticalmente si es necesario
                        margin: '10px' // Espacio alrededor de los botones
                    }}>
                        <Button label="Crear proyecto"
                            onClick={handleSubmit}
                            className='shadow-6 borde-none'
                            style={{
                                borderRadius: '10px',
                                fontSize: '16px',
                                fontFamily: '"Poppins", sans-serif',
                                alignItems: 'center',
                                width: '25%',
                                height: '2.5rem',
                                color: '#ffffff ',
                                backgroundColor: '#1C4587',
                                position: 'relative',
                                justifyContent: 'center', // Centrar horizontalmente
                                alignContent: 'center', // Centrar verticalmente
                                margin: '10px' // Centrar respecto a su contenedor padre
                            }
                            } />
                        <Button
                            label='Cancelar'
                            onClick={onCancel}
                            className='shadow-6 border-none'
                            style={{
                                borderRadius: '10px',
                                fontSize: '16px',
                                fontFamily: '"Poppins", sans-serif',
                                alignItems: 'center',
                                width: '22%',
                                height: '2.5rem',
                                color: '#ffffff ',
                                backgroundColor: '#E22B12',
                                position: 'relative',
                                justifyContent: 'center', // Centrar horizontalmente
                                alignContent: 'center', // Centrar verticalmente
                                margin: '10px' // Centrar respecto a su contenedor padre
                            }
                            }
                        ></Button>
                        </div>
                </div>
            </div>
        </div>
    );
};
export default CreateNewProject;
