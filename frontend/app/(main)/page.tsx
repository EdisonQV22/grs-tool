'use client';
import background from '../../public/background.png';
import { useRouter } from 'next/navigation';
import React, { useEffect, useContext, useState, useRef } from 'react';
import { Button } from 'primereact/button';
import { Password } from 'primereact/password';
import { LayoutContext } from '../../layout/context/layoutcontext';
import { InputText } from 'primereact/inputtext';
import { classNames } from 'primereact/utils';
import Link from 'next/link';
import api from '../../api';
import Cookies from 'js-cookie';
import useAuth from '../../utils/authContext';
import { Toast } from 'primereact/toast';
import { useSearchParams } from 'next/navigation';

const LoginPage = () => {
    const [email, setEmail] = useState(''); // [valor, funcion para actualizar el valor 
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const { layoutConfig } = useContext(LayoutContext);
    const [isLoading, setIsLoading] = useState(false);
    const [user, loading] = useState(true);
    const router = useRouter();
    const toast = useRef<Toast>(null);
    const searchParams = useSearchParams();
    const returnUrl = searchParams.get('returnUrl') || '/dashboard';
    const containerClassName = classNames('surface-ground flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', { 'p-input-filled': layoutConfig.inputStyle === 'filled' });

    //Inicio de sesión
    const handleSubmit = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        if (!email || !password) {
            setErrorMessage('Por favor, complete todos los campos.');
            toast.current?.show({
                severity: 'error',
                summary: 'Campos obligatorios vacíos',
                detail: 'Por favor, complete todos los campos',
                life: 3000
            })
            return;
        }
        setIsLoading(true);
        try {

            const response = await api.post('/auth/login', { email, password }, 
            { withCredentials: true });
            console.log('Respuesta del login:', response);
            const token = response.data.token;
            if(token){
                Cookies.set('token', token, { path: '/' });
            console.log('Redirigiendo a:', returnUrl);
            router.push(returnUrl);
            }
            
            // console.log('token:', token);
            // if (token) {
            //         Cookies.set('token', token, { path: '/' });
            //         console.log('Redirigiendo a:', returnUrl);
            //         router.push(returnUrl);

            // } else {
            //     setErrorMessage('Error: token no recibido');
            //     console.log('Token not found');
            // }

        } catch (error) {
            setErrorMessage('Error: revise sus credenciales');
            toast.current?.show({
                severity: 'error',
                summary: 'Credenciales incorrectas',
                detail: 'El correo o contraseña ingresados son incorrectos',
                life: 3000
            })
            console.error('Login error:', error);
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
                                marginBottom: '1rem !important',
                            }}>
                            <div className="text-900 text-3xl font-medium mb-3">Bienvenido!</div>
                            <span className="text-600 font-medium"
                                style={{
                                    color: '#6c757d !important',
                                }}>Inicia sesión para continuar</span>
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
                                </label>
                                <InputText value={email} type="text" placeholder="Ingrese su correo electrónico" className="w-full md:w-25rem mb-5"
                                    style={{
                                        padding: '0.8rem',
                                        marginBottom: '20px !important',
                                        border: '1.75px solid #BDBDBD',
                                        borderRadius: '10px',

                                    }}
                                    onChange={(e) => setEmail(e.target.value)} />

                                <label htmlFor="password1" className="block text-900 font-medium text-xl mb-2"
                                    style={{
                                        fontSize: '15px !important',
                                        fontWeight: '500 !important',
                                        fontFamily: '"Poppins", sans-serif'
                                    }}>
                                    Contraseña
                                </label>

                                <input id="password1" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Ingrese su contraseña"
                                    className='w-full mb-5 p-inputtext p-component p-filled'
                                    type={showPassword ? 'text' : 'password'}
                                    style={{
                                        height: '2.7rem',
                                        marginBottom: '20px !important',
                                        backgroundColor: '#EEEEEE',
                                        borderRadius: '10px !important',
                                    }}
                                ></input>
                                <Button
                                    type='button'
                                    icon={showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'}
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="p-button-text p-button-secondary"
                                    style={{
                                        position: 'absolute',
                                        right: '28rem',
                                        top: '50%',
                                        transform: 'translateY(80%)',
                                        zIndex: '2',

                                    }}
                                />
                                <div className="flex align-items-center justify-content-between mb-5 gap-5"
                                    style={{
                                        marginBottom: '10px !important',
                                    }}>
                                    <Link href="/auth/recovery-password">
                                        <div className="font-medium no-underline ml-2 text-right cursor-pointer"
                                            style={{
                                                color: '#474747',
                                                fontSize: '13px !important',
                                                fontWeight: '500 !important',
                                                fontFamily: '"Poppins", sans-serif',
                                            }}>
                                            ¿Olvidó su contraseña?
                                        </div>
                                    </Link>
                                </div>
                                <div className="flex align-items-center justify-content-between mb-5 gap-5"
                                    style={{
                                        marginBottom: '20px !important',
                                    }}>
                                    <Link href="/auth/register">
                                        <div className="font-medium no-underline ml-2 text-right cursor-pointer"
                                            style={{
                                                color: '#424242',
                                                fontSize: '13px'
                                            }}>
                                            No tiene una cuenta ¿Regístrese?
                                        </div>
                                    </Link>
                                </div>
                                <Button label={isLoading ? '' : ' Ingresar'} className="button-login" onClick={handleSubmit}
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

export default LoginPage;
