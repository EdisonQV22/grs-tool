'use client'
import React, { useState, useEffect, useRef } from 'react';
import { getToken } from '../../../../../utils/helper';
import api from '../../../../../api';
import { AutoComplete } from 'primereact/autocomplete';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { useRouter, useSearchParams } from 'next/navigation';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tooltip } from 'primereact/tooltip';

interface DecodedToken{
    userId: string;
    projectRoleId: string;
    role: string;
    exp: number;
    userRoleId: string;
}

interface User {
    _id: string;
    email: string;
}

interface Role {
    _id: string;
    name: string;
}
interface Invitation {
    userEmail: string;
    roleName: string;
    sentDate: string;
    status: 'Pendiente' | 'Aceptado' | 'Rechazado';
}

const CreateNewMember = () => {
    const router = useRouter();
    const [dropdownItems, setDropdownItems] = useState<Role[]>([]);
    const [dropdownItem, setDropdownItem] = useState<Role | null>(null);
    const [selectedEmail, setSelectedEmail] = useState('');
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [suggestions, setSuggestions] = useState<User[]>([]);;
    const [invitations, setInvitations] = useState<Invitation[]>([]);
    const searchParams = useSearchParams();
    const projectId = searchParams.get('id');
    const toast = useRef<Toast | null>(null);

    useEffect(() => {
        const fetchRoles = async () => {
            if (!projectId || !/^[0-9a-fA-F]{24}$/.test(projectId)) {
                console.error('Invalid projectID:', projectId);
                return;
            }
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            try {
                const response = await api.get(`/project-roles/all/${projectId}`,
                    {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });
                const roles = response.data;
                setDropdownItems(roles);
                setDropdownItem(roles[0] || null);
            } catch (error) {
                console.error('Error fetching roles:', error);
            }
        };
        const fetchInvitations = async () => {
            if (!projectId) {
                return;
            }
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            try {
                const response = await api.get(`/members/invitations/${projectId}`,
                    {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });
                console.log('Response:', response.data);
                setInvitations(response.data);
            } catch (error) {
                console.error('Error fetching invitations:', error);
            }
        };

        fetchRoles();
        fetchInvitations();
    }, [projectId]);

    const fetchSuggestions = async (query: string) => {
        if (query.length > 0) {
            try {
                const token = getToken();
                if (!token) {
                    throw new Error('Token not found');
                }
                const response = await api.get(`/users/search/${query}`,
                    {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });
                setSuggestions(response.data);
            } catch (error) {
                console.error('Error fetching suggestions:', error);
            }
        } else {
            setSuggestions([]);
        }
    };

    const handleSendInvitation = async () => {
        console.log('Selected User:', selectedUser);
        console.log('Selected Role:', dropdownItem);
        if (!selectedUser || !dropdownItem || !projectId) {
            if (toast.current) {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'Por favor, selecciona un usuario y un rol antes de enviar la invitación.', life: 3000 });
            }
            return;
        }
        try {
            const response = await api.post('/members/create', {
                userId: selectedUser._id,
                projectRoleId: dropdownItem._id,
                projectId
            },
                {
                    headers: {
                        'Authorization': `Bearer ${getToken()}`
                    }
                });
            if (toast.current) {
                toast.current.show({ severity: 'success', summary: '¡Éxito!', detail: 'Invitación enviada correctamente.', life: 3000 });
            }
            console.log('Invitación enviada: ', response);
        } catch (error) {
            console.error('Error al enviar la invitación:', error);
            if (toast.current) {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'Error al enviar la invitación. Por favor, inténtalo de nuevo.', life: 3000 });
            }
        }
    };

    return (
        <div className="grid shadow-5" style={{ width: '67rem', marginBottom: '-30px', marginLeft: '-10rem' }}>
            <div className="col-12">
                <div className="card">

                    <Tooltip target=".custom-target-icon" />
                    <div
                        className='custom-target-icon'
                        onClick={() => router.push('/projects')}
                        data-pr-tooltip='Regresar a mis proyectos'
                        data-pr-position="mouse"

                        style={{
                            display: 'inline-flex',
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
                                marginTop: '-10px', // Ajusta según sea necesario
                            }}
                        ></i>
                    </div>
                    <h5>Agregar nuevo miembro del proyecto</h5>
                    <Toast ref={toast} />
                    <div className="p-fluid formgrid grid">
                        <div style={{ display: 'flex', alignItems: 'center', width: '60rem' }}>
                            <div className="field col-4">
                                <label htmlFor="nameMember" style={{ fontWeight: 'bold', fontSize: '16px' }}>Correo del usuario:</label>
                                <AutoComplete
                                    id="nameMember"
                                    value={selectedEmail}
                                    onChange={(e) => {
                                        setSelectedEmail(e.value);
                                        const user = suggestions.find(suggestion => suggestion.email === e.value);
                                        setSelectedUser(user || null);
                                    }}
                                    suggestions={suggestions.map(user => user.email)}
                                    completeMethod={(e) => fetchSuggestions(e.query)}
                                    dropdown
                                    forceSelection
                                />
                            </div>
                            <div className="field col-5">
                                <label htmlFor="role" style={{ fontWeight: 'bold', fontSize: '16px' }}>Rol:</label>
                                <Dropdown
                                    id="role"
                                    value={dropdownItem}
                                    options={dropdownItems}
                                    onChange={(e) => setDropdownItem(e.value)}
                                    optionLabel="name"
                                    placeholder="Seleccionar rol"
                                    style={{
                                        width: '10rem'
                                    }}
                                />
                            </div>
                            <Button label="Agregar"
                                onClick={handleSendInvitation}
                                style={{
                                    border: '0.75px solid #424242',
                                    borderRadius: '10px',
                                    fontSize: '16px',
                                    fontFamily: '"Poppins", sans-serif',
                                    marginLeft: '-11rem',
                                    marginTop: '0.50rem',
                                    width: 'auto',
                                    height: '2.65rem',
                                    color: '#ffffff',
                                    backgroundColor: '#1C4587',
                                }} />
                        </div>
                    </div>

                </div>
                <div className="card">
                    <h5>Historial de invitaciones</h5>
                    <DataTable value={invitations} paginator rows={10} emptyMessage='No se encontraron invitaciones'>
                        <Column field="userEmail" header="Correo del usuario" />
                        <Column field="roleName" header="Nombre del rol" />
                        <Column field="sentDate" header="Fecha de envío" />
                        <Column field="status" header="Estado" />
                    </DataTable>
                </div>
            </div>

        </div>
    );
};

export default CreateNewMember;