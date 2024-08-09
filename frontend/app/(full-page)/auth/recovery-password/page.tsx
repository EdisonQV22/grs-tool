'use client';
import background from '../../../../public/background.png';
import { useRouter } from 'next/navigation';
import React, { useEffect, useContext, useState, useRef } from 'react';
import { Button } from 'primereact/button';
import { Password } from 'primereact/password';
import { LayoutContext } from '../../../../layout/context/layoutcontext';
import { InputText } from 'primereact/inputtext';
import { classNames } from 'primereact/utils';
import Link from 'next/link';
import { Divider } from 'primereact/divider';
import { locale, addLocale } from 'primereact/api';
import api from '../../../../api';
import Cookies from 'js-cookie';
import path from 'path';
import useAuth from '../../../../utils/authContext';
import { Toast } from 'primereact/toast';


const RecoveryPasswordPage = () => {
    const [email, setEmail] = useState(''); // [valor, funcion para actualizar el valor 
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const { layoutConfig } = useContext(LayoutContext);
    const [isLoading, setIsLoading] = useState(false);
    const [user, loading] = useState(true);
    const toast = useRef<Toast>(null);
    const router = useRouter();

    addLocale('es', {
        firstDayOfWeek: 1,
        dayNames: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
        dayNamesShort: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
        dayNamesMin: ['D', 'L', 'M', 'X', 'J', 'V', 'S'],
        monthNames: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
        monthNamesShort: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
    });
    locale('es');
    const translateFeedback = (password: any) => {
        if (password.length < 6) {
            return "Muy débil";
        } else if (password.length < 8) {
            return "Débil";
        } else if (password.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/)) {
            return "Fuerte";
        } else {
            return "Medio";
        }
    };

    const containerClassName = classNames('surface-ground flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', { 'p-input-filled': layoutConfig.inputStyle === 'filled' });

    //Funcion para enviar correo con la nueva contraseña

    const handleSubmit = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMessage('');
        setSuccessMessage('');
        if (!email) {
            setErrorMessage('Este campo es obligatorio');
            setIsLoading(false);
            return;
        }
        try {
            const response = await api.post('/profile/recovery-password/', { email });
            if (response.status === 200) {
                setSuccessMessage('Se ha enviado un correo con la nueva contraseña')
                setTimeout(() => {
                    router.push('/')
                }, 2500); //se redirige después de 2,5 seg a la pagina del login
            } else {
                setErrorMessage('Error: no se pudo enviar el correo');
            }

        } catch (error: any) {
            if (error.response && error.response.status === 404) {
                if (toast.current) {
                    toast.current.show({ severity: 'error', summary: '¡Error!', detail: `El correo ingresado no es válido o no existe`, life: 3000 });
                }
            } else {
                console.error('Error interno:', error);
                setErrorMessage('Ocurrió un error inesperado. Por favor, inténtalo de nuevo.');
            }

        } finally {
            setIsLoading(false);
        }
    };
    return (
        <div className={containerClassName}
            style={{
                backgroundImage: `url(${background.src})`,
                backgroundSize: 'cover',
            }}>
            <div className="flex flex-column align-items-center justify-content-center"
                style={{
                    borderRadius: '20px',
                    marginTop: '0px',
                    border: '1.75px solid #BDBDBD',
                    padding: '40px 0px 40px 0px',
                    backgroundColor: '#ffffff',
                }}>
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
                                marginBottom: '1rem !important',
                            }}>
                            <div className="text-900 text-3xl font-medium mb-3">Reestablecer contraseña</div>
                            <span className="text-600 font-medium"
                                style={{
                                    color: '#6c757d !important',
                                }}>Ingresa tu correo electrónico</span>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div>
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
                                                fontWeight: 'normal',
                                                display: 'inline-flex',
                                                position: 'relative',
                                                marginLeft: '10px',
                                            }}>
                                            {errorMessage}
                                        </div>
                                    )}
                                </label>
                                <InputText value={email} type="text" placeholder="Ingrese su correo electrónico" className="w-full md:w-25rem mb-5"
                                    style={{
                                        padding: '0.8rem',
                                        marginBottom: '20px !important',
                                        border: '1.75px solid #BDBDBD',
                                        borderRadius: '10px',

                                    }}
                                    onChange={(e) => setEmail(e.target.value)} />
                                {successMessage && <div className="text-green-600 mb-4">{successMessage}</div>}
                                <Toast ref={toast} position='top-center' />
                                <div className="flex align-items-center justify-content-between mb-5 gap-5"
                                    style={{
                                        marginBottom: '10px !important',
                                    }}>
                                    <Link href="/auth/register">
                                    <div className="font-medium no-underline ml-2 text-right cursor-pointer"
                                        style={{
                                            color: '#474747',
                                            fontSize: '13px !important',
                                            fontWeight: '500 !important',
                                            fontFamily: '"Poppins", sans-serif',
                                        }}>
                                        No tienes una cuenta? Regístrate
                                    </div>
                                    </Link>
                                </div>
                                <div className="flex align-items-center justify-content-between mb-5 gap-5"
                                    style={{
                                        marginBottom: '20px !important',
                                    }}>
                                    <Link href="/">
                                        <div className="font-medium no-underline ml-2 text-right cursor-pointer"
                                            style={{
                                                color: '#424242',
                                                fontSize: '13px'
                                            }}>
                                            Ya tienes una cuenta?, Inicia Sesión
                                        </div>
                                    </Link>
                                </div>
                                <Button label={isLoading ? '' : ' Generar nueva contraseña'} className="button-login" onClick={handleSubmit}
                                    disabled={isLoading}
                                    style={{
                                        border: '1.75px solid #424242',
                                        borderRadius: '10px',
                                        fontSize: '18px',
                                        fontFamily: '"Poppins", sans-serif',
                                        alignItems: 'center',
                                        width: '80%',
                                        height: '2.7rem',
                                        color: '#ffffff ',
                                        backgroundColor: '#000000',
                                        display: 'flex', // Agregar flexbox
                                        justifyContent: 'center', // Centrar horizontalmente
                                        alignContent: 'center', // Centrar verticalmente
                                        margin: 'auto' // Centrar respecto a su contenedor padre
                                    }}>
                                    {isLoading && <i className='pi pi-spin pi-spinner'
                                        style={{
                                            fontSize: '1.5rem'
                                        }}></i>}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecoveryPasswordPage;
