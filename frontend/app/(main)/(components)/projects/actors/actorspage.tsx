'use client'
import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import api from '../../../../../api';
import { getToken } from '../../../../../utils/helper';

interface AddActorsProps {
    projectId: string; // Pasar el ID del proyecto
    onCancel: () => void; //Para cancelar y cerrar el modal
    onActorCreated: () => void; //Para indicar que se ha creado el actor correctamente
}
const ActorsPage: React.FC<AddActorsProps> = ({ projectId, onCancel, onActorCreated }) => {
    const [actorName, setActorName] = useState('');
    const [actorDescription, setActorDescription] = useState('');
    const [actors, setActors] = useState<{ name: string, description: string }[]>([]);
    const [errorMessage, setErrorMessage] = useState('');
    const handleAddActor = async () => {
        try {
            if (!actorName || !actorDescription) {
                setErrorMessage('Campo obligatorio.');
            }
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }

            await api.post(`/projects/${projectId}/create-actor`, {
                name: actorName,
                description: actorDescription
            }, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            setActors([...actors, { name: actorName, description: actorDescription }]);
            setActorName('');
            setActorDescription('');
            onActorCreated();
            onCancel();
        } catch (error) {
            console.error('Add actor error:', error);
        }
    };

    return (
        <div className="col-6" style={{
            width: '21rem',
            marginBottom: '-30px'
        }}>
            <div className='card'>
                <div className="p-fluid formgrid grid">
                    <div className="field col-12">
                        <label htmlFor="actorName" style={{
                                fontWeight: 'bold',
                                fontSize: '16px',
                            }}>Nombre del Actor:{errorMessage && (
                                <div
                                    style={{
                                        color: 'red',
                                        fontWeight: 'bold',
                                        fontSize: '11px',
                                        display: 'inline-flex',
                                        position: 'relative',
                                        marginLeft: '10px',
                                    }}>
                                    {errorMessage}
                                </div>
                            )}
                            </label>
                        <InputText
                            id="actorName"
                            type="text"
                            value={actorName}
                            onChange={(e) => setActorName(e.target.value)}
                        />
                    </div>
                    <div className="field col-12">
                        <label htmlFor="actorDescription"
                        style={{
                            fontWeight: 'bold',
                            fontSize: '16px',
                        }}>Descripción:{errorMessage && (
                            <div
                                style={{
                                    color: 'red',
                                    fontWeight: 'bold',
                                    fontSize: '11px',
                                    display: 'inline-flex',
                                    position: 'relative',
                                    marginLeft: '10px',
                                }}>
                                {errorMessage}
                            </div>
                        )}
                        </label>
                        <InputTextarea
                            id="actorDescription"
                            rows={3}
                            value={actorDescription}
                            onChange={(e) => setActorDescription(e.target.value)}
                        />
                    </div>
                    <Button label="Agregar"
                        onClick={handleAddActor}
                        className='shadow-6 borde-none'
                        style={{
                            borderRadius: '10px',
                            fontSize: '16px',
                            fontFamily: '"Poppins", sans-serif',
                            alignItems: 'center',
                            width: '50%',
                            height: '2.5rem',
                            color: '#ffffff ',
                            backgroundColor: '#1C4587',
                            position: 'relative',
                            justifyContent: 'center',
                            alignContent: 'center',
                            marginLeft: '25%',

                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default ActorsPage;
