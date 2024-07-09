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
import { getToken } from '../../../../../utils/helper';
import { useRouter } from 'next/navigation';
interface DropdownItem {
    name: string;
    code: string;
}

const content = (
    <div className="flex flex-row-reverse flex-flex-wrap-reverse">
        <div className="flex align-items-center justify-content-center" >
            <div className="ml-2">Proyecto creado correctamente</div>
        </div>
    </div>
);
const CreateNewProject = () => {
    const router = useRouter();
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
            console.log('token:', token)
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
            setTimeout(() => {
                setShowSuccessMessage(false);

            }, (2000));
        } catch (error) {
            console.error('Create project error:', error);
        }
    }

    return (
        <div className="grid">
            
            <div className="col-12" style={{
                marginTop: '-30px',
                marginLeft: '-150px',
                width:'67rem',
                padding:'25px 20px 0px 10px',
            }}>
                
                <div className="card">
                {showSuccessMessage && <Message
                style={{
                    border: 'solid #696cff',
                    borderWidth: '1.5px 2px 1.5px 6px',
                    backgroundColor: 'var(--green-50)',
                    justifyContent:'right',
                    width: '300px',
                    display:'flex',
                    marginLeft:'33rem',
                    position:'absolute'
                }}
                severity="success"
                content={content}
            />}
                    <div className='pi pi-arrow-left cursor-pointer'
                        onClick={() => router.push('/projects')}
                        style={{
                            fontSize: '1.5rem',
                            color: 'rgba(0,0,0,0.9)',
                            transition: 'background-color 0.3s ease'
                        }}
                    ></div>
                    <div className="col-12 lg:co-6 xl:col-3">
                        <div className="card mb-0 cursor-pointer"
                            onClick={() => router.push('/projects/newproject')}
                            style={{
                                backgroundColor: 'var(--blue-100)',
                                transition: 'background-color 0.3s ease',
                                justifyContent: 'right',
                                width: '225px',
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
                                    {/* <div className="text-900 font-medium text-xl">0</div> */}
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
