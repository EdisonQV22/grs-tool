/* eslint-disable @next/next/no-img-element */

import Link from 'next/link';
import { classNames } from 'primereact/utils';
import React, { forwardRef, useContext, useImperativeHandle, useRef } from 'react';
import { AppTopbarRef } from '../types/types';
import { LayoutContext } from './context/layoutcontext';
import api from '../api';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

const AppTopbar = forwardRef<AppTopbarRef>((props, ref) => {
    const { layoutConfig, layoutState, onMenuToggle, showProfileSidebar } = useContext(LayoutContext);
    const menubuttonRef = useRef(null);
    const topbarmenuRef = useRef(null);
    const topbarmenubuttonRef = useRef(null);

    useImperativeHandle(ref, () => ({
        menubutton: menubuttonRef.current,
        topbarmenu: topbarmenuRef.current,
        topbarmenubutton: topbarmenubuttonRef.current
    }));
    const router = useRouter();
    const handleLogout = async () => {
        try {
            await api.post('/auth/logout',);
            Cookies.remove('token');
            router.push('/');
        } catch (error) {
            console.error('Login error:', error);
        }
    };
    return (
        <div className="layout-topbar">
            <Link href="/" className="layout-topbar-logo" style={{
                alignItems: 'center',
                position: 'relative',
                display: 'flex', // Agregar flexbox
                justifyContent: 'center', // Centrar horizontalmente
                alignContent: 'center', // Centrar verticalmente
                margin:'35%'
                
            }}>
                <img src={`/layout/images/logo2-grs-${layoutConfig.colorScheme !== 'light' ? 'white' : 'white'}.svg`} width="50px" height={'35px'} alt="logo" />
                <span 
                style={{
                    color: 'white',
                    fontSize: '1.25rem',
                    
                }}>GRS Computación</span>
            </Link>

            {/* <button ref={menubuttonRef} type="button" className="p-link layout-menu-button layout-topbar-button" onClick={onMenuToggle}
            style={{
                color: 'white',
                padding:'0px 10px 0px 0px'
            }}>
                <i className="pi pi-bars" />
            </button> */}

            <button ref={topbarmenubuttonRef} type="button" className="p-link layout-topbar-menu-button layout-topbar-button" onClick={showProfileSidebar}>
                <i className="pi pi-ellipsis-v" />
            </button>

            <div ref={topbarmenuRef} className={classNames('layout-topbar-menu', { 'layout-topbar-menu-mobile-active': layoutState.profileSidebarVisible })}>
                <button type="button" className="p-link layout-topbar-button"
                onClick={() => router.push('/profile')}
                style={{
                    color: 'white'
                }}>
                    <i className="pi pi-user"
                    ></i>
                    <span>Perfil</span>
                </button>
                <Link href="/logout">
                    <button type="button" className="p-link layout-topbar-button" onClick={handleLogout}
                    style={{
                        color: 'white'
                    }}>
                        <i className="pi pi-sign-out"></i>
                        <span>Salir</span>
                    </button>
                </Link>
            </div>
        </div>
    );
});

AppTopbar.displayName = 'AppTopbar';

export default AppTopbar;
