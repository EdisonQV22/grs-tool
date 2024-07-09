'use client'
import React from 'react';
import Link from 'next/link';
import { AppMenuItem } from '../types/types';

const AppMenuitem = ({ item }: { item: AppMenuItem }) => {
    const itemClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (item.command) {
            item.command({ originalEvent: event, item: item });
        }
    };

    return (
        <li className="layout-menuitem" >
            <Link href={item.to || ''} passHref>
                <div onClick={(e) => itemClick(e)} className="p-ripple" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
                    <i className={`layout-menuitem-icon ${item.icon}`} style={{ 
                        fontSize: '1.75rem', // Ajusta el tamaño del icono según tus necesidades
                        color: '#343a40',
                        marginBottom:'0.25rem',
                        paddingTop: '0.5rem', // Ajusta el espacio entre el icono y el borde del contenedor
                    }}></i>
                    <span className="layout-menuitem-root-text" style={{
                        color: '#343a40',
                        paddingBottom: '2rem', // Ajusta el espacio entre el texto y el borde del contenedor
                        fontSize: '1rem', // Ajusta el tamaño del texto según tus necesidades
                    }}>{item.label}</span>
                </div>
            </Link>
        </li>
    );
};

export default AppMenuitem;