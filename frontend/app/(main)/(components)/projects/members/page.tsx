'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Calendar } from 'primereact/calendar';

const CreateNewMember = () => {
    const [date, setDate] = useState<null | { name: string; code: string }>(null);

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
                            >Nombre:</label>
                            <InputText id="nameMember" type="text" />
                        </div>
                        <div className="field col-5">
                            <label htmlFor="lastnameMember"
                            style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                            }}>Apellido:</label>
                            <InputText id="lastnameMember" type="text" />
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

export default CreateNewMember;
