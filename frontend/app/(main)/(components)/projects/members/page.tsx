'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';

interface DropdownItem {
    name: string;
    code: string;
}
    
const CreateNewMember = () => {
    const [date, setDate] = useState<null | { name: string; code: string }>(null);
    const [dropdownItem, setDropdownItem] = useState<DropdownItem | null>(null);
    const dropdownItems: DropdownItem[] = useMemo(
        () => [
            { name: 'Analista', code: 'An' },
            { name: 'Auditor', code: 'Au' }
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
                    <h5>Agregar nuevo miembro</h5>
                    <div className="p-fluid formgrid grid">
                        <div className="field col-5">
                            <label htmlFor="nameMember" 
                            style={{
                                fontWeight: 'bold',
                                fontSize: '16px',
                            }}
                            >Correo/Usuario:</label>
                            <InputText id="nameMember" type="text" />
                        </div>
                        <div className="field">
                        <label htmlFor="type">Tipo de colaborador</label>
                        <Dropdown id="type" value={dropdownItem} onChange={(e) => setDropdownItem(e.value)} options={dropdownItems} optionLabel="name" placeholder="--"></Dropdown>
                    </div>
                        
                                <Button label="Agregar" 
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

export default CreateNewMember;
