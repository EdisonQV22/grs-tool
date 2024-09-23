/* eslint-disable @next/next/no-img-element */
import React, { useContext } from 'react';
import AppMenuitem from './AppMenuitem';
import { LayoutContext } from './context/layoutcontext';
import { MenuProvider } from './context/menucontext';
import { AppMenuItem } from '../types/types';

const AppMenu = () => {
    const { layoutConfig } = useContext(LayoutContext);

    const model: AppMenuItem[] = [
        { label: 'Inicio', icon: 'pi pi-fw pi-home', to: '/dashboard' },
        { label: 'Proyectos', icon: 'pi pi-fw pi-folder', to: '/projects' },
        // { label: 'Requisitos', icon: 'pi pi-fw pi-pencil', to: '/requirements' },
        { label: 'Mi perfil', icon: 'pi pi-fw pi-user', to: '/profile' },
        // { label: 'Documentos ERS', icon: 'pi pi-fw pi-file-edit', to: '/documents-ers' },
    ];

    return (
        <MenuProvider>
            
            <ul className="layout-menu">
                {model.map((item, i) => (
                    <AppMenuitem item={item} key={item.label} />
                ))}
            </ul>
        </MenuProvider>
    );
};

export default AppMenu;
