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
        <li className="layout-menuitem">
            <Link href={item.to || ''} passHref>
                <div onClick={(e) => itemClick(e)} className="p-ripple" style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                }}>
                    <i className={`layout-menuitem-icon ${item.icon}`} style={{ 
                        fontSize: '1.75rem',
                        color: '#343a40',
                        marginRight: '0.5rem', // Espacio entre el icono y el texto
                        marginBottom:'3rem',
                        marginLeft:'0.5rem'
                    }}></i>
                    <span className="layout-menuitem-root-text" style={{
                        color: '#343a40',
                        fontSize: '1rem',
                        marginBottom:'2.5rem'
                    }}>{item.label}</span>
                </div>
            </Link>
        </li>
    );
};

export default AppMenuitem;
