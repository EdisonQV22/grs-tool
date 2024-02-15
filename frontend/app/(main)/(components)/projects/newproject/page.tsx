'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';

interface DropdownItem {
    name: string;
    code: string;
}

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

    return (
        <div className="grid">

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
                            <InputText id="nameProject" type="text" />
                        </div>
                        <div className="field col-12">
                            <label htmlFor="address"
                            style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                            }}>Objetivo General:</label>
                            <InputTextarea id="address" rows={4} />
                        </div>
                        <div className="field col-12 ">
                            <label htmlFor="city"
                            style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                            }}>Objetivo(s) específico(s):</label>
                            <InputTextarea id="city" rows={4} />
                        </div>
                        <div className="field col-4 ">
                            <label htmlFor="city"
                            style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                            }}>Fecha inicio:</label>
                            <Calendar id="buttondisplay" value={date} onChange={(e) => setDate(e.value)} showIcon />
                        </div>
                                <Button label="Crear proyecto" 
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
                                }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateNewProject;
