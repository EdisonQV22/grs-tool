/* eslint-disable @next/next/no-img-element */

import React, { useContext } from 'react';
import AppMenuitem from './AppMenuitem';
import { LayoutContext } from './context/layoutcontext';
import { MenuProvider } from './context/menucontext';
// import Link from 'next/link';
import { AppMenuItem } from '../types/types';

const AppMenu = () => {
    const { layoutConfig } = useContext(LayoutContext);

    const model: AppMenuItem[] = [
        {
            label: 'Inicio',
            items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: '/dashboard' }]
        },
        {
            label: 'Proyectos',
            items: [
                { label: 'Crear proyecto', icon: 'pi pi-fw pi-plus-circle', to: '/projects/newproject', badge: 'NEW' },
                { label: 'Miembros de proyecto', icon: 'pi pi-fw pi-user-plus', to: '/projects/members', badge: 'NEW' },
                { label: 'Mis proyectos', icon: 'pi pi-fw pi-list', url: 'https://primeflex.org/', target: '_blank' }
            ]
        },
        {
            label: 'Requisitos',
            items: [
                { label: 'Nuevo requisito', icon: 'pi pi-pencil', to: '/requirements/new-requirement' },
                { label: 'Modificar requisito', icon: 'pi pi-fw pi-bookmark', to: '/uikit/floatlabel' },
                { label: 'Listar requisitos', icon: 'pi pi-fw pi-list', to: '/uikit/input' },
            ]
        },
        {
            label: 'Informes',
            items: [
                { label: 'Generar informe', icon: 'pi pi-fw pi-file-edit', to: '/utilities/icons' },
                { label: 'Ver informes', icon: 'pi pi-fw pi-clone', url: 'https://primeflex.org/', target: '_blank' }
                
            ]
        },
    ];

    return (
        <MenuProvider>
            <ul className="layout-menu">
                {model.map((item, i) => {
                    return !item?.seperator ? <AppMenuitem item={item} root={true} index={i} key={item.label} /> : <li className="menu-separator"></li>;
                })}
            </ul>
        </MenuProvider>
    );
};

export default AppMenu;
