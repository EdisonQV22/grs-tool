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
    const [bornDay, setBornDay] = useState<Date | null>(null);   
    const [newPassword, setNewPassword] = useState('');
    const [repeatNewPassword, setRepeatNewPassword] = useState(''); 
    const [isButtonDisabled, setIsButtonDisabled]= useState(false);
    const [tooltipMessage, setTooltipMessage] =useState('');
    const toast = useRef<Toast>(null);
    //Verificar que las contraseñas sean iguales
    const checkPasswords = useMemo(() => {
        return newPassword === repeatNewPassword;
    }, [newPassword, repeatNewPassword]);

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
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
                const userData= response.data;
                const date= new Date(userData.bornDate);
                setBornDay(date);
                setFirstName(userData.firstName);
                setLastName(userData.lastName);
                setEmail(userData.email);
                setBackupEmail(userData.email_2);
                setPhone(userData.phone);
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
            if(newPassword || repeatNewPassword){
                if (!checkPasswords) {
                    setIsButtonDisabled(true);
                    setTooltipMessage('Las contraseñas no coinciden');
                    toast.current?.show({severity:'error',summary:'Error',detail:'Las contraseñas no coinciden'});
                    return;
                }else{
                    console.log('password:',newPassword);
                    await api.put(`/profile/update-password/`,
                    {
                        password: newPassword
                    },
                    {
                        headers:{
                            'Authorization': `Bearer ${token}`
                        }
                    })
                }

            }
            
            await api.put('/profile/update/', {
                email_2:backupEmail,
                phone,
                bornDate: bornDay,
            },{
                headers:{
                    'Authorization': `Bearer ${token}`
                }
            });
            showToast();
            setNewPassword('');
            setRepeatNewPassword('');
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
                                onChange={(e)=> setBornDay(e.value as Date)} showIcon />
                        </div>
                        <div className="field col-6 ">
                            <label htmlFor="pass"
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                }}>Nueva Contraseña:</label>
                            <InputText
                                type='password'
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                
                            />
                        </div>
                        <div className="field col-6 ">
                            <label htmlFor=""
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                }}>Repetir Nueva Contraseña:</label>
                            <InputText
                                type='password'
                                onChange={(e) => setRepeatNewPassword(e.target.value)}
                            />
                        </div>
                        
                        <Button label="Actualizar perfil"
                            onClick={handleUpdateProfile}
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
