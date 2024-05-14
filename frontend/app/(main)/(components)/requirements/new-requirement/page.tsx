'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';

interface DropdownItem {
    name: string;
    code: string;
}

const FormLayoutDemo = () => {
    const [dropdownItem1, setDropdownItem1] = useState<DropdownItem | null>(null);
    const [dropdownItem2, setDropdownItem2] = useState<DropdownItem | null>(null);

    const dropdownItems1: DropdownItem[] = useMemo(
        () => [
            { name: 'Requisito Funcional', code: 'RF' },
            { name: 'Requisito no funcional', code: 'RNF' }
        ],
        []
    );

    const dropdownItems2: DropdownItem[] = useMemo(
        () => [
            { name: 'Alta', code: 'A' },
            { name: 'Media', code: 'M' },
            { name: 'Baja', code: 'B' }
        ],
        []
    );

    useEffect(() => {
        setDropdownItem1(dropdownItems1[0]);
    }, [dropdownItems1]);

    useEffect(() => {
        setDropdownItem2(dropdownItems2[0]);
    }, [dropdownItems2]);

    return (
        <div className="grid">
            <div className="col-12 md:col-6">
                <div className="card p-fluid">
                    <div className="field">
                        <label htmlFor="type">Tipo requisito</label>
                        <Dropdown id="type" value={dropdownItem1} onChange={(e) => setDropdownItem1(e.value)} options={dropdownItems1} optionLabel="name" placeholder="--"></Dropdown>
                    </div>
                    <div className="field">
                        <label htmlFor="name1">Nombre</label>
                        <InputText id="name-project" type="text" />
                    </div>
                    <div className="field">
                        <label htmlFor="description">Descripción</label>
                        <InputTextarea id="description" rows={4} />
                    </div>
                    {/*PRIORIDAD ALTA, MEDIA, BAJA */}
                    <div className="field">
                        <label htmlFor="type">Prioridad</label>
                        <Dropdown id="type" value={dropdownItem2} onChange={(e) => setDropdownItem2(e.value)} options={dropdownItems2} optionLabel="name" placeholder="--"></Dropdown>
                    </div>
                </div>
            </div>

            <div className="col-12 md:col-6">
                <div className="card p-fluid">
                    <div className="field grid">
                        <label htmlFor="name3" className="col-12 mb-2 md:col-2 md:mb-0">
                            ID:
                        </label>
                        <div className="col-12 md:col-10">
                            <InputText id="name3" type="text"/>
                        </div>
                    </div>
                    <div className="field grid">
                        <label htmlFor="email3" className="col-12 mb-2 md:col-2 md:mb-0">
                            RFN:
                        </label>
                        <div className="col-12 md:col-10">
                            <InputText id="email3" type="text" />
                        </div>
                    </div>
                    
                </div>
                <Button label="Submit"></Button>
            </div>
            
        </div>
    );
};

export default FormLayoutDemo;
