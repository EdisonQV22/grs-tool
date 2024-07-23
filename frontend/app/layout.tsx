'use client';
import { LayoutProvider } from '../layout/context/layoutcontext';
import { PrimeReactProvider } from 'primereact/api';
import 'primereact/resources/primereact.css';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';
import '../styles/layout/layout.scss';
import {setToken, getToken} from '../utils/helper';
import { useEffect, useState } from 'react';

interface RootLayoutProps {
    children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
    const [sessionExpired, setSessionExpired]=useState(false);
    const resetSession =()=>{
        const token=getToken();
        if(token){
            setToken(token); //Se reinicia la expiración del token
        }
    }
    const setUpSessionTimer = ()=>{
        const events =['click','mousemove', 'keypress', 'scroll'];
        events.forEach(event =>{
            window.addEventListener(event,resetSession);
        });
    }

    const checkSession = ()=>{
        const token=getToken();
        if(!token){
            setSessionExpired(true);
        }else{
            setSessionExpired(false);
        }
        
    };

    const handleUserActivity =()=>{
        const path= window.location.pathname;
        const isPublicRoute= path === '/auth/register' || path === '/auth/recovery-password';
        if(sessionExpired && !isPublicRoute){
            window.location.href ='/';
        }
    }
    useEffect(()=>{
        setUpSessionTimer();
        const intervalId =setInterval(checkSession, 1000*60*5); //se verifica la sesión cada minuto
        return ()=> clearInterval(intervalId);
    });

    useEffect(()=>{
        const events = ['click', 'mousemove', 'keypress', 'scroll'];
        events.forEach(event => {
            window.addEventListener(event, handleUserActivity);
        });

        return () => {
            events.forEach(event => {
                window.removeEventListener(event, handleUserActivity);
            });
        };
    },[sessionExpired]);
    return (
        <html lang="es" suppressHydrationWarning>
            <head>
                <link id="theme-css" href={`/themes/lara-light-indigo/theme.css`} rel="stylesheet"></link>
            </head>
            <body>
                <PrimeReactProvider>
                    <LayoutProvider>{children}</LayoutProvider>
                </PrimeReactProvider>
            </body>
        </html>
    );
}