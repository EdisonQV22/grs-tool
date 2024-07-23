'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { getToken } from '../../../../../utils/helper';
import api from '../../../../../api';
import { AutoComplete } from 'primereact/autocomplete';
import { DataTable, DataTableFilterMeta } from 'primereact/datatable';
import { Column } from 'primereact/column';
interface DropdownItem {
    name: string;
    code: string;
}

const CreateNewMember = () => {
    const [date, setDate] = useState<null | { name: string; code: string }>(null);
    const [dropdownItem, setDropdownItem] = useState<DropdownItem | null>(null);
    const [selectedEmail, setSelectedEmail] = useState('');
    const [suggestions, setSuggestions] = useState<DropdownItem[]>([]);
    const dropdownItems: DropdownItem[] = useMemo(
        () => [
            { name: 'Analista de negocios', code: 'An' },
            { name: 'Validador', code: 'V' }
        ],
        []
    );
    useEffect(() => {
        setDropdownItem(dropdownItems[0]);
    }, [dropdownItems]);

    const fecthSuggestions = async (query: string) => {
        console.log('Fetching suggestions for:', query);
        try {
            if (query.length > 0) {
                const token = getToken();
                console.log('token:', token)
                if (!token) {
                    throw new Error('Token not found');
                }
                const response = await api.get(`/users/search/${query}`, {
                    withCredentials: true
                });
                console.log('Fetching suggestions for:', response.data);
                setSuggestions(response.data);
            } else {
                setSuggestions([]);
            }
        } catch (error) {
            console.error('Error fetching suggestions:', error);
        }

    };

    return (
        <div className="grid shadow-5" style={{
            width: '67rem',
            marginBottom: '-30px',
            marginLeft: '-10rem',

        }}>

            <div className="col-12">
                <div className="card">
                    <h5>Agregar nuevo miembro del proyecto</h5>
                    <div className="p-fluid formgrid grid">
                        <div className="field col-5">
                            <label htmlFor="nameMember"
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '16px',
                                }}
                            >Correo/Usuario:</label>
                            {/* <InputText id="nameMember" type="text" /> */}
                            <AutoComplete id="nameMember" value={selectedEmail} onChange={(e) => {
                                console.log('AutoComplete value changed:', e.value);
                                setSelectedEmail(e.target.value)
                            }}
                                suggestions={suggestions}
                                completeMethod={(e) => {
                                    console.log('completeMethod called with query:', e.query);
                                    fecthSuggestions(e.query)
                                }
                                } field="email"
                                dropdown
                                forceSelection
                            />

                        </div>
                        <div className="field">
                            <label htmlFor="type">Rol</label>
                            <Dropdown id="type" value={dropdownItem} onChange={(e) => setDropdownItem(e.value)} options={dropdownItems} optionLabel="name" placeholder="--"></Dropdown>
                        </div>

                        <Button label="Agregar"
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
                            }} />
                    </div>
                    <DataTable 
                paginator
                rows={10}
                className='datatable-responsive'
                dataKey='id'
               
                filterDisplay='row'
                globalFilterFields={['name']}
                style={{ paddingTop: '1rem' }}
               

                emptyMessage="No se encontraron usuarios vinculados al proyecto."
            >
                <Column field='nameUser' header='Nombre del usuario' 
                ></Column>
                <Column field='emailUser' header='Correo electrónico'
                    body={(rowData) => {
                        // Comprobar si endDate existe y es una fecha válida
                        const createdDate = rowData.created ? new Date(rowData.created).toLocaleDateString() : '-- / -- / --';
                        return createdDate;
                    }}
                ></Column>
                <Column field='rolProject'
                    header='Rol del proyecto'
                    
                ></Column>
                <Column 
                field='stateUser'
                header='Estado' 
                    
                ></Column>
            </DataTable>
                </div>
            </div>
        </div>
    );
};

export default CreateNewMember;
