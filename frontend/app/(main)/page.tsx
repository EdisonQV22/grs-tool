/* eslint-disable @next/next/no-img-element */
'use client';
import background from '../../public/background.png';
import { useRouter } from 'next/navigation';
import React, { useContext, useState } from 'react';
import { Button } from 'primereact/button';
import { Password } from 'primereact/password';
import { LayoutContext } from '../../layout/context/layoutcontext';
import { InputText } from 'primereact/inputtext';
import { classNames } from 'primereact/utils';
import Link from 'next/link';

const LoginPage= () => {
    const [password, setPassword] = useState('');
    const { layoutConfig } = useContext(LayoutContext);

    const router = useRouter();
    const containerClassName = classNames('surface-ground flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', { 'p-input-filled': layoutConfig.inputStyle === 'filled' });

    return (
        <div className={containerClassName} 
        style={{
            backgroundImage: `url(${background.src})`,
            backgroundSize: 'cover',
        }}>
            <div className="flex flex-column align-items-center justify-content-center"
            style={{
                borderRadius:'20px',
                marginTop: '0px',
                border: '1.75px solid #BDBDBD',
                padding: '40px 0px 40px 0px',
                backgroundColor: '#ffffff',
            }}>
                <img src={`/layout/images/logo-${layoutConfig.colorScheme === 'light' ? 'dark' : 'white'}.svg`} alt="GRS logo" className="mb-2 w-4rem flex-shrink-0" />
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
                            <div className="text-900 text-3xl font-medium mb-3">Bienvenido!</div>
                            <span className="text-600 font-medium" 
                            style={{
                                color:'#6c757d !important',
                            }}>Inicia sesión para continuar</span>
                        </div>

                        <div>
                            <label htmlFor="email1" className="block text-900 text-xl font-medium mb-2"
                            style={{
                                fontSize: '15px !important',
                                fontWeight: '500 !important',
                                fontFamily: '"Poppins", sans-serif'
                            }}>
                                Correo electrónico
                            </label>
                            <InputText id="email1" type="text" placeholder="Ingrese su correo electrónico" className="w-full md:w-25rem mb-5" 
                            style={{ 
                                padding: '0.8rem',
                                marginBottom:'20px !important', 
                                border: '1.75px solid #BDBDBD',
                                borderRadius: '10px',
                                
                                }} />

                            <label htmlFor="password1" className="block text-900 font-medium text-xl mb-2"
                            style={{
                                fontSize: '15px !important',
                                fontWeight: '500 !important',
                                fontFamily: '"Poppins", sans-serif'
                            }}>
                                Contraseña
                            </label>
                            <Password inputId="password1" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Ingrese su contraseña" toggleMask className="w-full mb-5" inputClassName="w-full p-3 md:w-25rem"
                            style={{
                                height:'2.7rem',
                                marginBottom:'20px !important',
                                backgroundColor: '#EEEEEE',
                                borderRadius: '10px !important',
                                
                            }}></Password>

                            <div className="flex align-items-center justify-content-between mb-5 gap-5" 
                            style={{
                                marginBottom:'10px !important',
                            }}>
                                <a className="font-medium no-underline ml-2 text-right cursor-pointer" 
                                style={{ 
                                    color: '#474747',
                                    fontSize: '13px !important',
                                    fontWeight: '500 !important',
                                    fontFamily: '"Poppins", sans-serif',
                                     }}>
                                    ¿Olvidó su contraseña?
                                </a>
                            </div>
                            <div className="flex align-items-center justify-content-between mb-5 gap-5" 
                            style={{
                                marginBottom:'20px !important',
                            }}>
                                <a className="font-medium no-underline ml-2 text-right cursor-pointer" 
                                style={{ 
                                    color: '#474747',
                                    fontSize: '13px !important',
                                    fontWeight: '500 !important',
                                    fontFamily: '"Poppins", sans-serif',
                                     }}>
                                        <Link href="/auth/register"
                                        style={{
                                            color: '#424242',
                                            textDecoration: 'underline black',
                                            fontSize: '13px'
                                        }}>
                                    No tiene una cuenta ¿Registrese?
                                    </Link>
                                </a>
                            </div>
                            <Button label="Ingresar" className="button-login" onClick={() => router.push('/')}
                            style={{
                                border: '1.75px solid #424242',
                                borderRadius: '10px',
                                fontSize: '18px',
                                fontFamily: '"Poppins", sans-serif',
                                alignItems: 'center',
                                width:'80%',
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

export default LoginPage;
