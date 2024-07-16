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


addLocale('es', {
    firstDayOfWeek: 1,
    // showMonthAfterYear: true,
    dayNames: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
    dayNamesShort: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
    dayNamesMin: ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'],
    monthNames: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    monthNamesShort: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
    today: 'Hoy',
    clear: 'Limpiar'
});
const content = (
    <div className="flex flex-row-reverse flex-flex-wrap-reverse">
        <div className="flex align-items-center justify-content-center" >
            <div className="ml-2">Proyecto creado correctamente</div>
        </div>
    </div>
);
const CreateNewProject = () => {

    const [date, setDate] = useState<Nullable<Date>>(null);
    const router = useRouter();
    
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
    const toast = useRef<Toast>(null);
    //Mensaje de confirmación
    const showToast = () => {
        toast.current?.show({ severity: 'info', summary: 'Info', detail: 'Proyecto creado correctamente' });
    }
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
            console.log('token:', token);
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
            showToast();
        } catch (error) {
            console.error('Create project error:', error);
        }
    }

    return (
        <div className="grid">

            <Toast ref={toast} position='top-center'></Toast>

            <div className="col-12" style={{
                marginTop: '-30px',
                marginLeft: '-150px',
                width: '67rem',
                padding: '25px 20px 0px 10px',
            }}>

                <div className="card">
                    <Tooltip target=".custom-target-icon" />
                    <i
                        className='pi pi-arrow-left custom-target-icon p-text-secondary'
                        onClick={() => router.push('/projects')}
                        data-pr-tooltip='Regresar'
                        data-pr-position="right"
                        data-pr-at="right+5 top"
                        data-pr-my="left center-2"
                        style={{
                            fontSize: '1.75rem',
                            color: 'rgba(0,0,0,0.9)',
                            transition: 'background-color 0.3s ease',
                            backgroundColor: 'white',
                            border: 'none',
                            marginTop: '-10px',
                            cursor: 'pointer'
                        }}
                    >
                    </i>
                    <div className="col-12 lg:co-6 xl:col-3">
                        <div className="card mb-0 cursor-pointer"
                            onClick={() => router.push('/projects/newproject')}
                            style={{
                                backgroundColor: 'var(--blue-100)',
                                transition: 'background-color 0.3s ease',
                                justifyContent: 'right',
                                width: '225px',
                                height: '5rem',
                                display: 'flex',
                                marginLeft: '40rem',
                                position: 'absolute',
                                marginTop: '-2rem'
                            }}

                        >
                            <div className="flex align-items-center justify-content-center" style={{
                                height: '1.5rem'
                            }}>
                                <div>
                                    <span className="block text-900 font-medium mb-3">Crear nuevo proyecto</span>
                                </div>
                                <div className="flex align-items-center justify-content-center bg-blue-100 border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                                    <i className="pi pi-plus text-green-500"
                                        style={{
                                            fontSize: '1.7rem',
                                            alignContent: 'center'
                                        }} />
                                </div>
                            </div>
                        </div>
                    </div>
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
                                locale='es'
                                value={created}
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
                                locale='es'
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
                                width: '22%',
                                height: '2.5rem',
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
