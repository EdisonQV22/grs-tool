/* eslint-disable @next/next/no-img-element */
'use client';
import background from '../../../../public/background.png';
import { useRouter } from 'next/navigation';
import React, { useContext, useState, useRef } from 'react';
import { Button } from 'primereact/button';
import { LayoutContext } from '../../../../layout/context/layoutcontext';
import { InputText } from 'primereact/inputtext';
import { classNames } from 'primereact/utils';
import Link from 'next/link';
import api from '../../../../api';
import { error } from 'console';
import { Toast } from 'primereact/toast';

const RegisterPage = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] =useState('');
    const [isValidEmail, setIsValidEmail] = useState(true);
    const { layoutConfig } = useContext(LayoutContext);
    const router = useRouter();
    const toast = useRef<Toast>(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const containerClassName = classNames('surface-ground flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', { 'p-input-filled': layoutConfig.inputStyle === 'filled' });

    //Validar correo electrónico
    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }
    //Cambio de correo electrónico
    const handleEmailChange = (e: { target: { value: any; }; }) => {
        const emailValue = e.target.value;
        setEmail(emailValue);
        setIsValidEmail(validateEmail(emailValue));
    }

    //Función para registrar nuevos usuarios
    const handleRegister =async()=>{
        //Comprobar campos obligatorios
        setErrorMessage('');
        setSuccessMessage('');
        if(!firstName || !lastName || !email){
            setErrorMessage('Este campo es obligatorio');
            return;
        }
        if(!isValidEmail){
            toast.current?.show({
                severity: 'info',
                summary: 'Correo inválido',
                detail: 'Por favor ingresa un correo válido',
                life: 3000
            })
            return;
        }
        try {
            const emailCheck = await api.post('/auth/check-email', {email});
            if (emailCheck.data.exists) {
                toast.current?.show({
                    severity: 'warn',
                    summary: 'Aviso',
                    detail: 'El correo electrónico ingresado ya esta registrado.',
                    life: 3000
                })
                return;
            }
        } catch (error) {
            console.error('Error al verificar el correo', error);
            return;
        }

        const userData= {firstName, lastName, email};

        try {
            const response =await api.post('/auth/signup',userData);
            if (response.status===201) {
                toast.current?.show({
                    severity: 'success',
                    summary: 'Registro exitoso',
                    detail: 'Se ha enviado un correo con su contraseña para poder iniciar sesión.',
                    life: 3000
                });

                setTimeout(()=>{
                    router.push('/');
                },3000)
            }else{
                console.error('Error al registrar el usuario');
            }
        } catch (error) {
            console.error('Error al enviar el registro', error);
            
        }
    }

    return (
        <div className={containerClassName}
        style={{
            backgroundImage: `url(${background.src})`,
            backgroundSize: 'cover',
        }}>
            <div className="flex flex-column align-items-center justify-content-center"
            style={{
                borderRadius:'20px',
                marginTop: '20px',
                border: '1.75px solid #BDBDBD',
                padding: '20px 0px 20px 0px',
                backgroundColor: '#ffffff',
            }}>
                <Toast ref={toast} />
                <img src={`/layout/images/logo-${layoutConfig.colorScheme === 'light' ? 'dark' : 'white'}.svg`} alt="GRS logo" className="mb-2 w-3rem flex-shrink-0" />
                <div
                    style={{
                        borderRadius: '56px',
                        padding: '0',
                        background: 'linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)'
                    }}
                >
                    <div className="w-full surface-card py-2 px-5 sm:px-5" 
                    style={{ 
                        borderRadius: '53px', 
                    }}>
                        <div className="text-center mb-5" 
                        style={{
                            marginBottom:'1rem !important',
                        }}>
                            <div className="text-900 text-3xl font-medium mb-3"
                            style={{
                                fontSize: '22px !important'
                            }}>Registrarse</div>
                            <span className="text-600 font-medium" 
                            style={{
                                color:'#6c757d !important',
                                fontSize: '15px'
                            }}>A continuación crea tu cuenta</span>
                        </div>

                        <div>
                            <label id="lbl-names" className="block text-900 text-xl font-medium mb-2"
                                style={{
                                    fontSize: '15px !important',
                                    fontWeight: '500 !important',
                                    fontFamily: '"Poppins", sans-serif'
                                }}>
                                    Nombres
                                    {errorMessage && (
                                        <div
                                            style={{
                                                color: 'red',
                                                fontWeight: 'bold',
                                                fontSize: '12px',
                                                display: 'inline-flex',
                                                position: 'relative',
                                                marginLeft: '10px',
                                            }}>
                                            {errorMessage}
                                        </div>
                                    )}
                            </label>
                            <InputText id="names" type="text" placeholder="Ingrese sus nombres" className="w-full md:w-25rem mb-5" 
                            style={{ 
                                padding: '0.8rem',
                                marginBottom:'20px !important', 
                                border: '1.75px solid #BDBDBD',
                                borderRadius: '10px',
                                
                                }}
                            value={firstName} onChange={(e)=> setFirstName(e.target.value)}
                                />
                            <label id="lbl-names" className="block text-900 text-xl font-medium mb-2"
                                style={{
                                    fontSize: '15px !important',
                                    fontWeight: '500 !important',
                                    fontFamily: '"Poppins", sans-serif'
                                }}>
                                    Apellidos
                                    {errorMessage && (
                                        <div
                                            style={{
                                                color: 'red',
                                                fontWeight: 'bold',
                                                fontSize: '12px',
                                                display: 'inline-flex',
                                                position: 'relative',
                                                marginLeft: '10px',
                                            }}>
                                            {errorMessage}
                                        </div>
                                    )} 
                            </label>
                            <InputText id="names" type="text" placeholder="Ingrese sus apellidos" className="w-full md:w-25rem mb-5" 
                            style={{ 
                                padding: '0.8rem',
                                marginBottom:'20px !important', 
                                border: '1.75px solid #BDBDBD',
                                borderRadius: '10px',
                                
                                }}
                                value={lastName} onChange={(e)=> setLastName(e.target.value)}
                                />
                            <label htmlFor="email1" className="block text-900 text-xl font-medium mb-2"
                            style={{
                                fontSize: '15px !important',
                                fontWeight: '500 !important',
                                fontFamily: '"Poppins", sans-serif'
                            }}>
                                Correo electrónico
                                {errorMessage && (
                                        <div
                                            style={{
                                                color: 'red',
                                                fontWeight: 'bold',
                                                fontSize: '12px',
                                                display: 'inline-flex',
                                                position: 'relative',
                                                marginLeft: '10px',
                                            }}>
                                            {errorMessage}
                                        </div>
                                    )}
                            </label>
                            <InputText id="email1" type="text" placeholder="Ingrese su correo electrónico" className={classNames('w-full md:w-25rem mb-5', { 'p-invalid': !isValidEmail })} 
                            style={{ 
                                padding: '0.8rem',
                                marginBottom:'20px !important', 
                                border: '1.75px solid #BDBDBD',
                                borderRadius: '10px',
                                
                                }} 
                            value={email} onChange={handleEmailChange}
                                />
                            <div className="flex align-items-center justify-content-between mb-5 gap-5" 
                            onClick={() => router.push('/')}
                            style={{
                                marginBottom:'20px !important',
                            }}>
                                
                                <Link href="/">
                                <div className="font-medium no-underline ml-2 text-right cursor-pointer" 
                                    style={{ 
                                        color: '#424242',
                                        fontSize: '13px' }}>
                                        Ya tiene una cuenta, Inicie sesión
                                    </div>
                                </Link>
                            </div>
                            <Button label="Registrarse" className="button-register" onClick={handleRegister}
                            style={{
                                border: '1.75px solid #424242',
                                borderRadius: '10px',
                                fontSize: '18px',
                                fontFamily: '"Poppins", sans-serif',
                                alignItems: 'center',
                                width:'60%',
                                height:'2.7rem',
                                color: '#ffffff ',
                                backgroundColor: '#000000',
                                display: 'flex', // Agregar flexbox
                                justifyContent: 'center', // Centrar horizontalmente
                                alignContent: 'center', // Centrar verticalmente
                                margin: 'auto' // Centrar respecto a su contenedor padre
                            }}></Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default RegisterPage;
