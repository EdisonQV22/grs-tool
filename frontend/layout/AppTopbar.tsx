import Link from 'next/link';
import { classNames } from 'primereact/utils';
import React, { forwardRef, useContext, useEffect, useImperativeHandle, useRef } from 'react';
import { AppTopbarRef } from '../types/types';
import { LayoutContext } from './context/layoutcontext';
import api from '../api';
import { getToken, removeToken } from '../utils/helper';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
interface User {
    firstName: string;
}
const AppTopbar = forwardRef<AppTopbarRef>((props, ref) => {
    const { layoutConfig, layoutState, onMenuToggle, showProfileSidebar } = useContext(LayoutContext);
    const menubuttonRef = useRef(null);
    const topbarmenuRef = useRef(null);
    const topbarmenubuttonRef = useRef(null);
    const [userName, setUserName] = React.useState('');

    useImperativeHandle(ref, () => ({
        menubutton: menubuttonRef.current,
        topbarmenu: topbarmenuRef.current,
        topbarmenubutton: topbarmenubuttonRef.current
    }));
    const router = useRouter();
    //Obtener usuario
    const fecthUserData = async () => {
        try {
            const token = getToken();
            if (!token) {
                console.log('No existe token');
                throw new Error('Token not found');
            }
            console.log("Token en el encabezado:", `Bearer ${token}`);
            const response = await api.get('/users/user-profile', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            console.log('probbando solicitud: ', response);
            const userData = response.data;
            const date = new Date(userData.bornDate);
            setUserName(`${userData.firstName} ${userData.lastName}`);
        } catch (error) {
            console.log('error en apptobar')
            console.error('Profile user error:', error);
        }
    };

    useEffect(() => {
        fecthUserData();
    }, []);


    const handleLogout = async () => {
        try {
            const token = getToken();
            await api.post('/auth/logout', {}, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            removeToken();
            window.location.href = '/';
            //router.push('/');
        } catch (error) {
            console.error('Login error:', error);
        }
    };
    return (
        <div className="layout-topbar">
            <Link href="https://computacion.unl.edu.ec/" target="_blank">
                <img className='shadow-6' src={`/layout/images/logo-cc-v2.png`} width="50rem" height='50rem' alt="logo-cis" style={{

                    backgroundColor: 'var(--surface-0)',
                    borderRadius: '50%',
                }} />
            </Link>
            <Link href='https://unl.edu.ec/' target="_blank">
                <img className='' src={`/layout/images/logo-unl-white.png`} width="auto" height='45rem' alt="logo-cis" style={{
                    paddingLeft: '1rem',
                    opacity: '0.85',

                }} />
            </Link>
            <Link href="/" className="layout-topbar-logo" style={{
                alignItems: 'center',
                position: 'relative',
                display: 'flex', // Agregar flexbox
                justifyContent: 'center', // Centrar horizontalmente
                alignContent: 'center', // Centrar verticalmente
                margin: '20%'

            }}>
                <img src={`/layout/images/logo2-grs-${layoutConfig.colorScheme !== 'light' ? 'white' : 'white'}.svg`} width="50px" height={'35px'} alt="logo" />
                <span
                    style={{
                        color: 'white',
                        fontSize: '1.25rem',

                    }}>ERS TOOL CC</span>
            </Link>
            <button ref={topbarmenubuttonRef} type="button" className="p-link layout-topbar-menu-button layout-topbar-button" onClick={showProfileSidebar}>
                <i className="pi pi-ellipsis-v" />
            </button>

            <div ref={topbarmenuRef} className={classNames('layout-topbar-menu', { 'layout-topbar-menu-mobile-active': layoutState.profileSidebarVisible })}>
                <button type="button" className="layout-topbar-button"
                    onClick={() => router.push('/profile')}
                    style={{
                        color: 'white',
                        width: '4rem',
                        marginLeft: '-10rem',
                        border:'none',
                        backgroundColor:'transparent'

                    }}>
                    <i className="pi pi-user" style={{

                        marginTop: '-1rem',
                    }}
                    ></i>
                    <span>Perfil</span>
                    <div style={{
                        display: 'flex',
                        position: 'absolute',
                        marginTop: '2.5rem',
                        marginLeft: '1rem',
                        width: '6rem',
                        fontSize: '0.95rem',
                        overflow: 'hidden',       // Oculta el contenido desbordado
                        textOverflow: 'ellipsis', // Muestra puntos suspensivos (...)
                        whiteSpace: 'nowrap'
                    }}>{userName}</div>
                </button>

                <button type="button" className="layout-topbar-button" onClick={handleLogout}
                    style={{
                        color: 'white',
                        marginLeft: '2.5rem',
                        border:'none',
                        backgroundColor:'transparent'
                    }}>
                    <i className="pi pi-sign-out" style={{
                        marginTop: '-1rem',
                    }}></i>
                    <span>Salir</span>
                    <div style={{
                        display: 'flex',
                        position: 'absolute',
                        marginTop: '3rem',
                        marginLeft: '3.5rem',
                        width: '6rem',
                        fontSize: '0.95rem',
                        overflow: 'hidden',       // Oculta el contenido desbordado
                        textOverflow: 'ellipsis', // Muestra puntos suspensivos (...)
                        whiteSpace: 'nowrap'
                    }}>Salir</div>
                </button>
            </div>
        </div>
    );
});

AppTopbar.displayName = 'AppTopbar';

export default AppTopbar;
