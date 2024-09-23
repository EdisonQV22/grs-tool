'use client';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import api from '../../../../../api';
import { getToken } from '../../../../../utils/helper';
import { Dialog } from 'primereact/dialog';
import { Card } from 'primereact/card';
import { useRouter, useSearchParams } from 'next/navigation';
import { Tooltip } from 'primereact/tooltip';
import { Toast } from 'primereact/toast';
import { FileUpload } from 'primereact/fileupload';
import CustomFileUpload from './upload-archive';


interface Actor {
    id: string,
    name: string;
    description: string;

}
interface Priority {
    name: string;
    code: string;
}
interface Type {
    name: string;
    code: string;
}

interface Technique {
    name: string;
    documents?: File[];
}
interface Attribute {
    name: string;
}
const FormLayoutDemo = () => {
    const router = useRouter();
    const [actors, setActors] = useState<Actor[]>([]);
    const [selectedActor, setSelectedActor] = useState<Actor | null>(null);
    const [action, setAction] = useState('');
    const [context, setContext] = useState('');
    const [priorities] = useState<Priority[]>([
        { name: 'Alta', code: 'alta' },
        { name: 'Media', code: 'media' },
        { name: 'Baja', code: 'baja' }
    ]);
    const [types] = useState<Type[]>([
        { name: 'Funcional', code: 'F' },
        { name: 'No funcional', code: 'NF' },
    ]);
    const [elicitationTechnique] = useState<Technique[]>([
        { name: 'Entrevista' },
        { name: 'Cuestionario' },
        { name: 'Observación' },
        { name: 'Taller' },
        { name: 'Revisión de documentos' },
        { name: 'Prototipos' }
    ]);

    const [qualityAttributes] = useState<Attribute[]>([
        { name: 'Usabilidad' },
        { name: 'Eficiencia' },
        { name: 'Fiabilidad' },
        { name: 'Mantenibilidad' },
        { name: 'Portabilidad' },
        { name: 'Seguridad' },
        { name: 'Funcionalidad' },
        { name: 'Interoperabilidad' }
    ]);

    const [selectedType, setSelectedType] = useState<Type | null>(null);
    const [selectedPriority, setSelectedPriority] = useState<Priority | null>(null);
    const [selectedTechnique, setSelectedTechnique] = useState<Technique | null>(null);
    const [selectedAttribute, setSelectedAttribute] = useState<Attribute | null>(null);
    const [showInfo, setShowInfo] = useState<String | null>(null);
    const [requirementName, setName] = useState('');
    const [descriptionRF, setDescriptionRF] = useState('');
    const [descriptionRNF, setDescriptionRNF] = useState('');
    const [descriptionHU, setDescriptionHU] = useState('');
    const [priority, setPriority] = useState('');
    const [state, setState] = useState('');
    const [requirementId, setID] = useState('');
    const [newActorName, setNewActorName] = useState('');
    const [newActorDescription, setNewActorDescription] = useState('');
    const [showCreateActorModal, setShowCreateActorModal] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const searchParams = useSearchParams();
    const projectId = searchParams.get('id');
    const toast = useRef<Toast>(null);
    const fetchActors = async () => {
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            console.log('Project ID: ', projectId);
            const response = await api.get(`/projects/${projectId}/all-actors`, {
                headers:{
                    'Authorization': `Bearer ${token}`
                }
            });
            // setActors(response.data);
            const actors = response.data.map((actor: any) => ({
                name: actor.name,
                description: actor.description
            }));
            setActors(actors);
            setSelectedActor(actors.length > 0 ? actors[0] : null);
        } catch (error) {
            console.error('Fetch actors error:', error);
            setActors([{ id: '', name: 'Crear nuevo actor', description: '' }]);
        }
    };

    useEffect(() => {
        fetchActors();
    }, []);

    const handleActorChange = (e: any) => {
        const selectedValue = e.value;
        if (selectedValue && selectedValue.name === 'Crear nuevo actor') {
            setShowCreateActorModal(true);
        } else {
            setShowCreateActorModal(false);
            setSelectedActor(selectedValue);
        }
    }

    useEffect(() => {
        if (selectedType?.code === 'F' && selectedActor && action && context) {
            setDescriptionRF(`El sistema debe permitir al ${selectedActor.name} ${action} para ${context}`);
            setDescriptionHU(`Como ${selectedActor.name} deseo ${action} para poder ${context}`);
        }
    }, [selectedActor, action, context]);


    const createActor = async () => {
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            await api.post('/projects/${}', {
                name: newActorName,
                description: newActorDescription,
            },
                {
                    headers:{
                        'Authorization': `Bearer ${token}`
                    }
                });
            setShowCreateActorModal(false);
            fetchActors();
        } catch (error) {
            console.error('Create actor error:', error);
        }
    }
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const handleFileChange = (file: File | null) => {
        setSelectedFile(file);
        setSelectedTechnique(prev => ({ ...prev, documents: file ? [file] : [] }));
    };


    //selecionar tecnica
    const handleSelectedTechnique = (e: any) => {
        const technique = e.value;
        if (!technique.documents) {
            technique.documents = [];
        }
        setSelectedTechnique(technique);
    }

    //Funcion para crear un nuevo requisito
    const handleSubmit = async () => {
        try {
            const token = getToken()
            console.log('token:', token)
            if (!token) {
                throw new Error('Token not found');
            }
            if (!projectId) {
                console.log('no existe el id del proyecto');
                return;
            }
            if (selectedType?.code === 'F') {

                console.log('selectedTechnique.documents:', selectedTechnique?.documents);
                console.log('Lengtht: ', selectedTechnique?.documents?.length);
                if (selectedTechnique?.documents?.length === 0) {
                    console.log('no se ha seleccionado ningun documento');
                    toast.current?.show({ severity: 'warn', summary: '', detail: 'No se seleccionó ningun documento', life: 4000 });
                    return;
                }
                if (!action || !descriptionRF || !selectedPriority || !selectedTechnique || !selectedActor || !selectedTechnique.name) {
                    setErrorMessage('Este campo es obligatorio');
                    return;
                }
                console.log('projectId:', projectId);
                const formData = new FormData();
                formData.append('name', action);
                formData.append('description', descriptionRF);
                formData.append('priority', selectedPriority?.code);
                formData.append('projectId', projectId);
                formData.append('type', 'Functional');
                formData.append('elicitationTechnique[name]', selectedTechnique.name);
                //formData.append('actors', JSON.stringify([selectedActor.id]));
                if (selectedFile) {
                    console.log('selectedFile:', selectedFile);
                    formData.append('documents', selectedFile);
                } else {
                    console.log('No se ha seleccccionado ningun documento');
                    return;
                }
                await api.post('/requirements/create', formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        'Authorization': `Bearer ${token}`
                    },
                });

            } else if (selectedType?.code === 'NF') {
                if (!descriptionRNF || !selectedPriority || !selectedAttribute) {
                    setErrorMessage('Este campo es obligatorio');
                    return;
                }
                await api.post('/requirements/create', {
                    description: descriptionRNF,
                    priority: selectedPriority?.code,
                    projectId,
                    type: "NonFunctional",
                    qualityAttribute: selectedAttribute ? { name: selectedAttribute.name } : null,//enviar nombre del atributo
                },
                    {
                        headers:{
                            'Authorization': `Bearer ${token}`
                        }
                    });
            } else {
                toast.current?.show({ severity: 'error', summary: '', detail: 'No se selecciono ningun tipo de requisito', life: 4000 });
                return;
            }
            toast.current?.show({ severity: 'success', summary: '', detail: 'Requisito creado correctamente', life: 4000 });

        } catch (error) {
            console.error('Create requirement error:', error);
            toast.current?.show({ severity: 'error', summary: '', detail: 'Error al crear requisito', life: 4000 });
            return;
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
                onHide={() => setShowCreateActorModal(false)}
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
                            width: '30%',
                            textAlign: 'center',
                            margin: '0 auto',
                        }}
                    >
                        <Button label="Crear Actor" onClick={createActor} />
                    </div>
                </div>
            </Dialog>
        );
    }, [showCreateActorModal, newActorName, newActorDescription]);

    return (
        <div className="grid">
            <div className="col-12 md:col-4 ">
                <Toast ref={toast} position='top-right' style={{
                    paddingTop: '5rem',
                }} />
                <div className="card p-fluid shadow-6" style={{
                    marginLeft: '-10rem'
                }}>
                    <Tooltip target=".custom-target-icon" />
                    <div
                        className='custom-target-icon'
                        onClick={() => router.push(`/requirements/project-requirement?id=${projectId}`)}
                        data-pr-tooltip='Regresar a mis requisitos'
                        data-pr-position="mouse"

                        style={{
                            display: 'inline-flex',
                            position: 'relative',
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
                                marginTop: '-10px',
                            }}
                        ></i>
                    </div>
                    <h3 style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        marginTop: '1rem',

                        textAlign: 'center',
                    }

                    }>Nuevo requisito</h3>
                    <div className="field">
                        <label htmlFor="type">Tipo de requisito:<sup style={{
                            color: 'red'
                        }}>*</sup></label>
                        <Dropdown
                            id="type"
                            value={selectedType}
                            onChange={(e) => setSelectedType(e.value)}
                            options={types}
                            optionLabel="name"
                            placeholder="Seleccionar tipo"></Dropdown>
                    </div>
                    {selectedType?.code === 'F' && (
                        <>
                            <div className='field'>
                                <label htmlFor="type">Técnica de elicitación: <sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div
                                        style={{
                                            color: 'red',
                                            fontWeight: 'normal',
                                            display: 'inline-flex',
                                            position: 'relative',
                                            marginLeft: '10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )} </label>
                                <Dropdown
                                    id="type"
                                    value={selectedTechnique}
                                    onChange={handleSelectedTechnique}
                                    // onChange={(e) => setSelectedTechnique(e.value)}
                                    options={elicitationTechnique}
                                    optionLabel="name"
                                    placeholder="Seleccionar técnica"></Dropdown>
                            </div>
                            {selectedTechnique &&(
                            <div className='field'>
                                <label htmlFor="type">Documento de elicitación: <sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div
                                        style={{
                                            color: 'red',
                                            fontWeight: 'normal',
                                            display: 'inline-flex',
                                            position: 'relative',
                                            marginLeft: '10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )} </label>  
                                 <CustomFileUpload onFileChange={handleFileChange} />
                                 
                            </div>
                            )}
                            <div className="field"
                                onMouseEnter={() => setShowInfo('actor')}
                                onMouseLeave={() => setShowInfo(null)}
                            >
                                <label htmlFor="type">Actor o rol <strong>(como)</strong>:<sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div
                                        style={{
                                            color: 'red',
                                            fontWeight: 'normal',
                                            display: 'inline-flex',
                                            position: 'relative',
                                            marginLeft: '10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )} </label>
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

                                <label htmlFor="name1">Acción <strong>(quiero)</strong>:<sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div
                                        style={{
                                            color: 'red',
                                            fontWeight: 'normal',
                                            display: 'inline-flex',
                                            position: 'relative',
                                            marginLeft: '10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )} </label>
                                <InputText id="name-project" type="text" value={action} onChange={(e) => setAction(e.target.value)}

                                    style={{
                                        marginBottom: '0.5rem',
                                    }} />
                                <small id="username-help" style={{
                                    fontStyle: 'italic',
                                }}>
                                    Ej: "quiero crear proyectos", "quiero visualizar mis proyectos", etc.
                                </small>
                            </div>
                            <div className="field"
                                onMouseEnter={() => setShowInfo('objeto')}
                                onMouseLeave={() => setShowInfo(null)}>
                                <label htmlFor="description">Contexto <strong>(para)</strong>:<sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div
                                        style={{
                                            color: 'red',
                                            fontWeight: 'normal',
                                            display: 'inline-flex',
                                            position: 'relative',
                                            marginLeft: '10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )} </label>
                                <InputTextarea id="description" value={context} onChange={(e) => setContext(e.target.value)}></InputTextarea>
                                <small id="username-help" style={{
                                    fontStyle: 'italic',
                                }}>
                                    Ej: "para gestionar mis proyectos de usuario", "para acceder a mi perfil de usuario", etc.
                                </small>
                            </div>
                            {/*PRIORIDAD ALTA, MEDIA, BAJA */}
                            <div className="field">
                                <label htmlFor="type">Prioridad:<sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div
                                        style={{
                                            color: 'red',
                                            fontWeight: 'normal',
                                            display: 'inline-flex',
                                            position: 'relative',
                                            marginLeft: '10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )} </label>
                                <Dropdown
                                    id="type"
                                    value={selectedPriority}
                                    onChange={(e) => setSelectedPriority(e.value)}
                                    options={priorities}
                                    optionLabel="name"
                                    placeholder="Seleccionar prioridad"></Dropdown>
                            </div>
                        </>
                    )}
                    {selectedType?.code === 'NF' && (
                        <>
                            <div className='field'>
                                <label htmlFor="type">Atributo de calidad / Categoría: <sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div
                                        style={{
                                            color: 'red',
                                            fontWeight: 'normal',
                                            display: 'inline-flex',
                                            position: 'relative',
                                            marginLeft: '10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )} </label>
                                <Dropdown
                                    id="type"
                                    value={selectedAttribute}
                                    onChange={(e) => setSelectedAttribute(e.value)}
                                    options={qualityAttributes}
                                    optionLabel="name"
                                    placeholder="Seleccionar Atributo de calidad"></Dropdown>
                            </div>
                            <div className="field">
                                <label htmlFor="requirementDescription">Descripción del requerimiento: <sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div
                                        style={{
                                            color: 'red',
                                            fontWeight: 'normal',
                                            display: 'inline-flex',
                                            position: 'relative',
                                            marginLeft: '10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )} </label>
                                <InputTextarea
                                    id="requirementDescription"
                                    value={descriptionRNF}
                                    onChange={(e) => setDescriptionRNF(e.target.value)}
                                />
                            </div>
                            {/*PRIORIDAD ALTA, MEDIA, BAJA */}
                            <div className="field">
                                <label htmlFor="type">Prioridad: <sup style={{
                                    color: 'red'
                                }}>*</sup>{errorMessage && (
                                    <div
                                        style={{
                                            color: 'red',
                                            fontWeight: 'normal',
                                            display: 'inline-flex',
                                            position: 'relative',
                                            marginLeft: '10px',
                                        }}>
                                        {errorMessage}
                                    </div>
                                )} </label>
                                <Dropdown
                                    id="type"
                                    value={selectedPriority}
                                    onChange={(e) => setSelectedPriority(e.value)}
                                    options={priorities}
                                    optionLabel="name"
                                    placeholder="Seleccionar prioridad"></Dropdown>
                            </div>
                        </>
                    )}
                    <Button label="Crear Requisito"
                        onClick={handleSubmit}
                        style={{
                            backgroundColor: 'var(--blue-600)',
                        }}
                    ></Button>

                </div>
            </div>
            <div className="col-12 md:col-8">
                <div className="previsualizacion-container" style={{ position: 'relative' }}>
                    <div className={`previsualizacion-content ${showInfo ? 'blur' : ''}`}>
                        <div className="card p-fluid shadow-5">
                            <h4 style={{ fontSize: '16px', fontWeight: 'bold', justifyContent: 'center', textAlign: 'center' }}>
                                Previsualización del requisito
                            </h4>
                            {selectedType?.code === 'F' && (
                                <>
                                    <div className="field" style={{ color: 'var(--primary-color-text);', backgroundColor: '#204484', fontWeight: 'bold', borderRight: 'none' }}>
                                        <div className="flex-container"
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                height: '3.5rem'
                                            }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Tipo de requisito:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputText
                                                    id="name"
                                                    type="text"
                                                    value={selectedType?.name}
                                                    style={{
                                                        border: 'none',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        borderRadius: '0',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.5rem',
                                                        height: '5rem',
                                                        width: '112%',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-container" style={{
                                            display: 'flex', alignItems: 'center', borderTopColor: 'white', borderTopWidth: '2px', borderTopStyle: 'solid',
                                            height: '4rem'
                                        }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Técnica de elicitación:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputText
                                                    id="name"
                                                    type="text"
                                                    value={selectedTechnique?.name}
                                                    style={{
                                                        border: 'none',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        borderRadius: '0',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.5rem',
                                                        height: '5rem',
                                                        width: '112%',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-container" style={{
                                            display: 'flex', alignItems: 'center', borderTopColor: 'white', borderTopWidth: '2px', borderTopStyle: 'solid',
                                            height: '4rem'
                                        }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Nombre del requisito:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputText
                                                    id="name"
                                                    type="text"
                                                    value={action}
                                                    style={{
                                                        border: 'none',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        borderRadius: '0',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.5rem',
                                                        height: '5rem',
                                                        width: '112%',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-container" style={{ display: 'flex', alignItems: 'center', borderTopColor: 'white', borderTopWidth: '2px', borderTopStyle: 'solid' }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Descripción:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputTextarea
                                                    id="name"
                                                    value={descriptionRF}
                                                    style={{
                                                        border: 'none',
                                                        borderStyle: 'none',
                                                        borderRadius: '0',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.8rem',
                                                        height: '5rem',
                                                        width: '112%',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-container" style={{
                                            display: 'flex', alignItems: 'center', borderTopColor: 'white', borderTopWidth: '2px', borderTopStyle: 'solid',
                                            height: '3.5rem'
                                        }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Prioridad:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputText
                                                    id="name"
                                                    type="text"
                                                    value={selectedPriority?.name}
                                                    style={{
                                                        border: 'none',
                                                        borderStyle: 'none',
                                                        borderRadius: '0',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.5rem',
                                                        width: '112%',
                                                        height: '3.5rem',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                        borderBottomColor: 'var(--surface-400)',
                                                        borderBottomWidth: '1.5px',
                                                        borderBottomStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                            {selectedType?.code === 'NF' && (
                                <>
                                    <div className="field" style={{ color: 'var(--primary-color-text);', backgroundColor: '#204484', fontWeight: 'bold', borderRight: 'none' }}>
                                        <div className="flex-container"
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                height: '3.5rem'
                                            }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Tipo de requisito:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputText
                                                    id="name"
                                                    type="text"
                                                    value={selectedType?.name}
                                                    style={{
                                                        border: 'none',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        borderRadius: '0',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.5rem',
                                                        height: '5rem',
                                                        width: '112%',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-container" style={{
                                            display: 'flex', alignItems: 'center', borderTopColor: 'white', borderTopWidth: '2px', borderTopStyle: 'solid',
                                            height: '4rem'
                                        }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Atributo de calidad:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputText
                                                    id="name"
                                                    type="text"
                                                    value={selectedAttribute?.name}
                                                    style={{
                                                        border: 'none',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        borderRadius: '0',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.5rem',
                                                        height: '5rem',
                                                        width: '112%',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex-container" style={{ display: 'flex', alignItems: 'center', borderTopColor: 'white', borderTopWidth: '2px', borderTopStyle: 'solid' }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Descripción:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputTextarea
                                                    id="name"
                                                    value={descriptionRNF}
                                                    style={{
                                                        border: 'none',
                                                        borderStyle: 'none',
                                                        borderRadius: '0',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.8rem',
                                                        height: '5rem',
                                                        width: '112%',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-container" style={{
                                            display: 'flex', alignItems: 'center', borderTopColor: 'white', borderTopWidth: '2px', borderTopStyle: 'solid',
                                            height: '3.5rem'
                                        }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Prioridad:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputText
                                                    id="name"
                                                    type="text"
                                                    value={selectedPriority?.name}
                                                    style={{
                                                        border: 'none',
                                                        borderStyle: 'none',
                                                        borderRadius: '0',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.5rem',
                                                        width: '112%',
                                                        height: '3.5rem',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                        borderBottomColor: 'var(--surface-400)',
                                                        borderBottomWidth: '1.5px',
                                                        borderBottomStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                    <div className={`previsualizacion-content ${showInfo ? 'blur' : ''}`}>
                        <div className="card p-fluid shadow-5">
                            
                            {selectedType?.code === 'F' && (
                                <>
                                <h4 style={{ fontSize: '16px', fontWeight: 'bold', justifyContent: 'center', textAlign: 'center' }}>
                                Historia de usuario sugerida
                            </h4>
                                    <div className="field" style={{ color: 'var(--primary-color-text);', backgroundColor: 'var(--blue-700)', fontWeight: 'bold', borderRight: 'none' }}>
                                        <div className="flex-container"
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                height: '3rem'
                                            }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Historia de Usuario:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputText
                                                    id="name"
                                                    type="text"
                                                    value={action}
                                                    style={{
                                                        border: 'none',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        borderRadius: '0',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.5rem',
                                                        height: '5rem',
                                                        width: '112%',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                    }}
                                                />
                                            </div>

                                        </div>

                                        <div className="flex-container" style={{ display: 'flex', alignItems: 'center', borderTopColor: 'white', borderTopWidth: '2px', borderTopStyle: 'solid' }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Descripción:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputTextarea
                                                    id="name"
                                                    value={descriptionHU}
                                                    style={{
                                                        border: 'none',
                                                        borderStyle: 'none',
                                                        borderRadius: '0',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.8rem',
                                                        height: '5rem',
                                                        width: '112%',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-container" style={{
                                            display: 'flex', alignItems: 'center', borderTopColor: 'white', borderTopWidth: '2px', borderTopStyle: 'solid',
                                            height: '3.5rem'
                                        }}>
                                            <label htmlFor="name" className="col-12" style={{ borderRightWidth: '2px', borderRightStyle: 'solid', borderRightColor: 'var(--surface-0)', width: '9rem', padding: '1.15rem', color: 'white' }}>
                                                Prioridad:
                                            </label>
                                            <div className="col-12" style={{ flex: 1, marginLeft: '1rem', height: '100%' }}>
                                                <InputText
                                                    id="name"
                                                    type="text"
                                                    value={selectedPriority?.name}
                                                    style={{
                                                        border: 'none',
                                                        borderStyle: 'none',
                                                        borderRadius: '0',
                                                        borderRightColor: 'var(--surface-400)',
                                                        borderRightWidth: '1.5px',
                                                        borderRightStyle: 'solid',
                                                        marginLeft: '-2rem',
                                                        marginTop: '-0.5rem',
                                                        marginBottom: '-0.5rem',
                                                        width: '112%',
                                                        height: '3.5rem',
                                                        borderTopColor: 'var(--surface-400)',
                                                        borderTopWidth: '1.5px',
                                                        borderTopStyle: 'solid',
                                                        borderBottomColor: 'var(--surface-400)',
                                                        borderBottomWidth: '1.5px',
                                                        borderBottomStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                    {showInfo === 'actor' && (
                        <Card className='shadow-8' style={{
                            position: 'absolute',
                            zIndex: 10,
                            backgroundColor: 'var(--surface-100)',
                            marginTop: '-15em',
                            color: '#000',
                            left: '0',
                            right: '0',
                        }}>
                            <b>¿Cómo?</b>
                            <i className="pi pi-user mr-2" style={{
                                fontSize: '1.25rem',
                                marginLeft: '.75rem'
                            }}></i>
                            <div>
                                <div className="field grid" style={{ marginTop: '1rem', textAlign: 'justify' }}>
                                    <label htmlFor="" className="col-12 mb-2 md:col-12 md:mb-0">
                                        <p>
                                            Se trata de cualquier <strong style={{ color: 'var(--red-500)' }}>persona o usuario</strong> que <strong style={{ color: 'var(--blue-600)' }}>interactúa con el software</strong> con el sistema. Los actores pueden ser usuarios finales, administradores, gerentes, etc, dependiendo del tipo de proyecto que se está desarrollando.
                                        </p>
                                    </label>
                                </div>
                            </div>
                        </Card>
                    )}
                    {showInfo === 'accion' && (
                        <Card className='shadow-8' style={{
                            position: 'absolute',
                            zIndex: 10,
                            backgroundColor: 'var(--surface-100)',
                            marginTop: '-15rem',
                            color: '#000',
                            left: '0',
                            right: '0',
                        }}>
                            <b>Quiero</b>
                            <i className="pi pi-star-fill mr-2" style={{
                                fontSize: '1.15rem',
                                marginLeft: '.5rem',
                            }}></i>
                            <div>
                                <div className="field grid" style={{ marginTop: '1rem', textAlign: 'justify' }}>
                                    <label htmlFor="" className="col-12 mb-2 md:col-12 md:mb-0">
                                        <p>
                                            Se describe la <strong style={{ color: 'var(--blue-600)' }}>acción o intención</strong>, que el actor desea llevar a cabo, es decir la <strong style={{ color: 'var(--red-500)' }}>funcionalidad o característica</strong> que se quiere lograr. Por ejemplo, "un usuario quiere enviar correos electrónicos, iniciar sesión, buscar un usuario", etc.
                                        </p>
                                    </label>
                                </div>
                            </div>
                        </Card>
                    )}
                    {showInfo === 'objeto' && (
                        <Card className='shadow-8' style={{
                            position: 'absolute',
                            zIndex: 10,
                            backgroundColor: 'var(--surface-100)',
                            marginTop: '-15rem',
                            color: '#000',
                            left: '0',
                            right: '0',
                        }}>
                            <b>Para</b>
                            <i className="pi pi-check-square mr-2" style={{
                                fontSize: '1.25rem',
                                marginLeft: '.5rem',
                            }}></i>
                            <div>
                                <div className="field grid" style={{ marginTop: '1rem', textAlign: 'justify' }}>
                                    <label htmlFor="" className="col-12 mb-2 md:col-12 md:mb-0">
                                        <p>
                                            Se detalla el <strong style={{ color: 'var(--blue-600)' }}>contexto en que se quiere lograr el requisito</strong> mediante esa funcionalidad o característica. Por ejemplo, un <strong style={{ textDecoration: 'underline' }}>usuario</strong> quiere <strong style={{ color: 'var(--red-500)', textDecoration: 'underline' }}>iniciar sesión</strong> <strong style={{ color: 'var(--yellow-500)', textDecoration: 'underline' }}>para acceder a su perfil de usuario</strong>", "Un administrador quiere buscar un usuario para ver su información", etc.
                                        </p>
                                    </label>
                                </div>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
            {showCreateActorModal && CreateActorModal}
        </div>
    );
};
export default FormLayoutDemo;
