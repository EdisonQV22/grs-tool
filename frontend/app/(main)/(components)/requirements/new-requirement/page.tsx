'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import api from '../../../../../api';
import { getToken } from '../../../../../utils/helper';
import { Dialog } from 'primereact/dialog';

interface Actor {
    name: string;
    description: string;

}
interface Priority {
    name: string;
    code: string;
}

const FormLayoutDemo = () => {
    const [actors, setActors] = useState<Actor []>([]);
    const [selectedActor, setSelectedActor] = useState<Actor | null>(null);
    const [priorities] = useState<Priority[]>([
        { name: 'Alta', code: 'A' },
        { name: 'Media', code: 'M' },
        { name: 'Baja', code: 'B' }
    ]);
    const [selectedPriority, setSelectedPriority] = useState<Priority | null>(null);
    const [showInfo, setShowInfo] = useState<String | null>(null);
    const [requirementName, setName] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('');
    const [state, setState] = useState('');
    const [requirementId, setID] = useState('');
    const [newActorName, setNewActorName] = useState('');
    const [newActorDescription, setNewActorDescription] = useState('');
    const [showCreateActorModal, setShowCreateActorModal] = useState(false);

    const fetchActors = async () => {
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            const response = await api.get('/actors', {
                withCredentials: true,
            });
            // setActors(response.data);
            const actors= response.data.map((actor: any) => ({
                name: actor.name,
                description: actor.description
                }));
            setActors(actors);
            setSelectedActor(actors.length > 0 ? actors[0] : null );
        } catch (error) {
            console.error('Fetch actors error:', error);
            setActors([{ name: 'Crear nuevo actor', description: '' }]);
        }
    };

    useEffect(() => {
        fetchActors();
    }, []);

    const handleActorChange = (e: any) => {
        const selectedValue = e.value;
        if (selectedValue && selectedValue.name === 'Crear nuevo actor') {
            setShowCreateActorModal(true);
        }else{
            setShowCreateActorModal(false);
            setSelectedActor(selectedValue);
        }
    }

    const createActor = async () => {
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            await api.post('/actors/create', {
                name: newActorName,
                description: newActorDescription,
            },
                {
                    withCredentials: true,
                });
            setShowCreateActorModal(false);
            fetchActors();
        } catch (error) {
            console.error('Create actor error:', error);
        }
    }
    //Funcion para crear un nuevo requisito
    const handleSubmit = async () => {
        try {
            const token = getToken()
            console.log('token:', token)
            if (!token) {
                throw new Error('Token not found');
            }
            await api.post('/requirements/create', {
                requirementName,
                description,
                priority,
                state,
                requirementId,
            },
                {
                    withCredentials: true,
                });

        } catch (error) {
            console.error('Create requirement error:', error);
        }
    }

    const actorOptionTemplate = (option: Actor) => {
        return (
            <div>
                <div>{option.name}</div>
            </div>
        );
    }
    const CreateActorModal = useMemo(() => {
        return (
            <Dialog
                header="Crear nuevo actor"
                visible={showCreateActorModal}
                onHide={()=>setShowCreateActorModal(false)}
                modal
                style={{ width: '40vw' }}
            >
            <div className="p-grid p-fluid">
                <div className="p-col-12" style={{
                    paddingBottom: '1.5rem',
                }}>
                    <label htmlFor="newActorName"
                    style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                    }}
                    >Nombre del Actor</label>
                    <InputText
                        id="newActorName"
                        value={newActorName}
                        onChange={(e) => setNewActorName(e.target.value)}
                    />
                </div>
                <div className="p-col-12" style={{
                    paddingBottom: '1.5rem',
                }}>
                    <label htmlFor="newActorDescription"
                    style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                    }}
                    >Descripción del Actor</label>
                    <InputTextarea
                        id="newActorDescription"
                        value={newActorDescription}
                        onChange={(e) => setNewActorDescription(e.target.value)}
                        rows={3}
                    />
                </div>
                <div className="p-col-12"
                style={{
                    display: 'flex',
                    width:'30%',
                    textAlign: 'center',
                    margin: '0 auto',
                }}
                >
                    <Button label="Crear Actor" onClick={createActor} />
                </div>
            </div>
        </Dialog>
        );
    },[showCreateActorModal, newActorName, newActorDescription]);


    return (
        <div className="grid">
            <div className="col-12 md:col-6">
                <div className="card p-fluid">
                <h3 style={{
                    fontSize: '1rem',
                    fontWeight: 'bold',
                }

                }>Nuevo requisito</h3>
                    <div className="field"
                        onMouseEnter={() => setShowInfo('actor')}
                        onMouseLeave={() => setShowInfo(null)}
                    >
                        <label htmlFor="type">Actor</label>
                        <Dropdown 
                        id="type" 
                        value={selectedActor} 
                        onChange={handleActorChange} 
                        options={actors} 
                        optionLabel="name" 
                        placeholder="--"
                        itemTemplate={actorOptionTemplate}
                        style={{
                            marginBottom: '0.5rem',
                        }}
                        ></Dropdown>
                        <small id="username-help" style={{
                            fontStyle: 'italic',
                        }}>
                            Ej: "como administrador", "como gerente", etc.
                        </small>
                    </div>
                    <div className="field"
                        onMouseEnter={() => setShowInfo('accion')}
                        onMouseLeave={() => setShowInfo(null)}
                    >

                        <label htmlFor="name1">Acción</label>
                        <InputText id="name-project" type="text" style={{
                            marginBottom: '0.5rem',
                        }}/>
                        <small id="username-help" style={{
                            fontStyle: 'italic',
                        }}>
                            Ej: "quiero crear proyectos", "quiero visualizar mis proyectos", etc.
                        </small>
                    </div>
                    <div className="field"
                        onMouseEnter={() => setShowInfo('objeto')}
                        onMouseLeave={() => setShowInfo(null)}>
                        <label htmlFor="description">Objeto</label>
                        <InputTextarea id="description" rows={4} />
                    </div>
                    {/*PRIORIDAD ALTA, MEDIA, BAJA */}
                    <div className="field">
                        <label htmlFor="type">Prioridad</label>
                        <Dropdown 
                        id="type" 
                        value={selectedPriority} 
                        onChange={(e) => setSelectedPriority(e.value)} 
                        options={priorities} 
                        optionLabel="name" 
                        placeholder="--"></Dropdown>
                    </div>
                    <div className="field grid">
                        <label htmlFor="name3" className="col-12 mb-2 md:col-2 md:mb-0">
                            ID:
                        </label>
                        <div className="col-12 md:col-10">
                            <InputText id="name3" type="text" />
                        </div>
                    </div>
                    <div className="field grid">
                        <label htmlFor="email3" className="col-12 mb-2 md:col-2 md:mb-0">
                            Tipo:
                        </label>
                        <div className="col-12 md:col-10">
                            <InputText id="email3" type="text" />
                        </div>
                    </div>
                    <Button label="Crear Requisito"></Button>
                </div>
            </div>

            <div className="col-12 md:col-6">
                <div className="card p-fluid">
                    {showInfo === 'actor' && (
                        <div>
                            <div className='pi pi-user' style={{
                                fontSize: '2rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}></div>

                            <h5 style={{
                                textAlign: 'center',
                            }
                            }>    Como ....</h5>
                            <div className="field grid"
                                style={{
                                    marginTop: '1rem',
                                    textAlign: 'justify'
                                }}
                            >
                                <label htmlFor="" className="col-12 mb-2 md:col-12 md:mb-0">
                                    <p>
                                        <strong>Actor: </strong>un actor es cualquier entidad (persona, sistema o dispositivo) que interactúa con el sistema. Los actores pueden ser usuarios finales, administradores, sistemas externos, etc.
                                    </p>


                                </label>
                            </div>
                        </div>
                    )}
                    {showInfo === 'accion' && (
                        <div>
                            <div className='pi pi-user' style={{
                                fontSize: '2rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}></div>

                            <h5 style={{
                                textAlign: 'center',
                            }
                            }>      Quiero ....</h5>
                            <div className="field grid"
                                style={{
                                    marginTop: '1rem',
                                    textAlign: 'justify'
                                }}
                            >
                                <label htmlFor="" className="col-12 mb-2 md:col-12 md:mb-0">
                                    <p>
                                        <strong>Accion: </strong>Se describe la acción que el actor desea realizar en el sistema. Por ejemplo, un actor puede querer iniciar sesión, crear un nuevo registro, editar un registro existente, etc.
                                    </p>


                                </label>
                            </div>
                        </div>
                    )}
                    {showInfo === 'objeto' && (
                        <div>
                            <div className='pi pi-user' style={{
                                fontSize: '2rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}></div>

                            <h5 style={{
                                textAlign: 'center',
                            }
                            }>      Para qué....</h5>
                            <div className="field grid"
                                style={{
                                    marginTop: '1rem',
                                    textAlign: 'justify'
                                }}
                            >
                                <label htmlFor="" className="col-12 mb-2 md:col-12 md:mb-0">
                                    <p>
                                        <strong>Objeto: </strong> Se describe el propósito de la acción. Por ejemplo, un actor puede querer iniciar sesión para acceder a su cuenta, crear un nuevo registro para almacenar información, editar un registro existente para corregir errores, etc.
                                    </p>


                                </label>
                            </div>
                            
                        </div>
                    )}
                    
                </div>
            </div>
            {showCreateActorModal && CreateActorModal}
        </div>
    );
};

export default FormLayoutDemo;
