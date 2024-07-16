'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import api from '../../../../api';
import { getToken, removeToken } from '../../../../utils/helper';
import { useParams, useRouter } from 'next/navigation';
import { Toast } from 'primereact/toast';
import { Tooltip } from 'primereact/tooltip';
import { Badge } from 'primereact/badge';


const ProfilePage = () => {
    const router = useRouter();
    const [firstName, setFirstName]= useState('');
    const [lastName, setLastName] =useState('');
    const [email, setEmail] =useState('');
    const [backupEmail, setBackupEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [bornDay, setBornDay] = useState<Date | undefined>(undefined);    
    const [isButtonDisabled, setIsButtonDisabled]= useState(false);
    const [tooltipMessage, setTooltipMessage] =useState('');
    const toast = useRef<Toast>(null);

    useEffect(() => {
        checkPasswordChangeLimit();
    }, []);
    const checkPasswordChangeLimit = async () => {
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            const response = await api.get('/profile/check-password-change-limit', {
                withCredentials: true
            });
            if (response.data.limitReached) {
                setIsButtonDisabled(true);
                setTooltipMessage('Se ha alcanzado el máximo de cambios. El próximo cambio se puede hacer dentro de 30 días.');
            }
        } catch (error) {
            console.error('Error al verificar el límite de cambios de contraseña:', error);
        }
    };

    //Mensaje de confirmación
    const showToast = () => {
        toast.current?.show({ severity: 'info', summary: 'Info', detail: 'Perfil actualizado correctamente' });
    }
    const handleDateChange = (e: any) => {
        const selectedDate = e.value as Date;
        setBornDay(selectedDate);
    }
    const handleUpdatePassword = async ()=> {
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            const response = await api.post('/profile/recovery-password/', { email});
            if (response.status===200) {
                alert('Se ha enviado un correo con la nueva contraseña')
                setTimeout(()=>{
                    removeToken();
                    router.push('/')
                },2500); //se redirige después de 2,5 seg a la pagina del login
            }else{
                alert('Error: no se pudo enviar el correo');
            }
        } catch (error) {
            console.error('Error: ', error);
            alert('Ha ocurrido un error al generar la nueva contraseña.')
            
        }
    }
    const fecthUserData = async () => {
        try {
            const token = getToken();
            if (!token) {
                throw new Error('Token not found');
            }
            const response = await api.get('/users/user-profile', {
                withCredentials: true
            });
                const userData= response.data;
                setFirstName(userData.firstName);
                setLastName(userData.lastName);
                setEmail(userData.email);
                // setBackupEmail(userData.backupEmail);
                // setPhone(userData.phone);
                // setBornDay(userData.bornDay);
        } catch (error) {
            console.error('Profile user error:', error);
        }
    };

    useEffect(()=>{
        fecthUserData();
    },[]);

    //Actualizar perfil de usuario
    const handleUpdateProfile = async ()=>{
        try {
            const token= getToken();
            if (!token) {
                throw new Error("Token not found");
            }
            await api.put('profile/update/:id', {
                backupEmail,
                phone,
                bornDay
            },{
                withCredentials:true,
            });
            showToast();
        } catch (error) {
            console.error('Error al actualizar el perfil: ',error);
        }
    };

    return (
        <div className="grid">

            <Toast ref={toast} position='top-center'></Toast>

            <div className="col-12" style={{
                marginTop: '-30px',

                width: '42rem',
                padding: '15px 0px 0px 0px',
            }}>

                <div className="card">
                    <Tooltip target=".custom-target-icon" />
                    <div
                        className='custom-target-icon'
                        onClick={() => router.push('/dashboard')}
                        data-pr-tooltip='Ir a la página principal'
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

                    <h2 style={{
                        fontSize: '20px',
                        position: 'relative',
                        justifyContent: 'center',
                        alignContent: 'center',
                        textAlign: 'center',
                        fontWeight: 'bolder',
                        paddingBottom: '2rem',
                        marginTop: '-1.5rem'
                    }}>Editar perfil</h2>
                    <div className="p-fluid formgrid grid" style={{
                        paddingLeft: '1.5rem',
                        paddingRight: '1.5rem'
                    }}>
                        <div className="field col-6" style={{
                            display: 'inline'
                        }}>
                            <label htmlFor="name"
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '16px',
                                }}
                            >Nombres:(*)</label>
                            <InputText
                                id="nameProject"
                                type="text"
                                readOnly
                                value={firstName}
                            />
                        </div>
                        <div className="field col-6" style={{
                            display: 'inline'
                        }}>
                            <label htmlFor="string"
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                }}>Apellidos:(*)</label>
                            <InputText
                                id="apellidos"
                                readOnly
                                value={lastName}
                            />
                        </div>
                        <div className="field col-12 ">
                            <label htmlFor="email"
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                }}>Correo electrónico: (*)</label>
                            <InputText
                                id="email"
                                readOnly
                                value={email}
                            />
                        </div>
                        <div className="field col-12 ">
                            <label htmlFor="email"
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                }}>Correo electrónico de respaldo:</label>
                            <InputText
                                id="email"
                                value={backupEmail}
                                onChange={(e) => setBackupEmail(e.target.value)}
                            />
                        </div>
                        <div className="field col-6 ">
                            <label htmlFor="phone"
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                }}>Celular:</label>
                            <InputText
                                id="phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>
                        <div className="field col-6 ">
                            <label htmlFor="bornday"
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                }}>Fecha nacimiento:</label>
                            <Calendar
                                id="bornday"
                                value={bornDay}
                                onChange={(e)=> setBornDay(e.value as Date)} showIcon style={{

                                }} />
                        </div>
                        <div className="field col-6 ">
                            <label htmlFor="password"
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                }}>Contraseña:</label>
                            <InputText
                                type='password'
                                id="phone"
                                value='userpassword'
                                readOnly
                            />
                        </div>
                        <Button label="Generar nueva contraseña"
                            onClick={handleUpdatePassword}
                            style={{
                                border: '0.75px solid #424242',
                                borderRadius: '10px',
                                fontSize: '16px',
                                fontFamily: '"Poppins", sans-serif',
                                alignItems: 'center',
                                width: '40%',
                                height: '2.5rem',
                                color: '#ffffff ',
                                backgroundColor: '#000000',
                                display: 'flex', // Agregar flexbox
                                justifyContent: 'center', // Centrar horizontalmente
                                alignContent: 'center', // Centrar verticalmente
                                margin: 'auto' // Centrar respecto a su contenedor padre
                            }
                            } />
                        <Button label="Actualizar perfil"
                            onClick={handleUpdateProfile}
                            disabled={isButtonDisabled}
                            title={tooltipMessage}
                            style={{
                                border: '0.75px solid #424242',
                                borderRadius: '10px',
                                fontSize: '16px',
                                fontFamily: '"Poppins", sans-serif',
                                alignItems: 'center',
                                width: '30%',
                                height: '2.5rem',
                                color: '#ffffff ',
                                backgroundColor: '#1C4587',
                                display: 'flex', // Agregar flexbox
                                justifyContent: 'center', // Centrar horizontalmente
                                alignContent: 'center', // Centrar verticalmente
                                margin: 'auto', // Centrar respecto a su contenedor padre
                                marginTop: '0.75rem'
                            }}
                            />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
