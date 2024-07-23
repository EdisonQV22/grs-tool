'use client';
import { Button } from 'primereact/button';
import { Chart } from 'primereact/chart';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Menu } from 'primereact/menu';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { LayoutContext } from '../../../layout/context/layoutcontext';
import Link from 'next/link';
import { Demo } from '../../../types/types';
import { ChartData, ChartOptions } from 'chart.js';
import api from '../../../api';
import { getUserProjects } from '../../../api';
import { getToken } from '../../../utils/helper';

const Dashboard = () => {
    const [projectCount, setProjectCount] = useState(0);
    const [lineOptions, setLineOptions] = useState<ChartOptions>({});
    const [lineData, setLineData]=useState({});
    const [totalRequirements, setTotalRequirements] = useState(0);
    const initialPieData: ChartData<'pie'> = {
        labels: [],
        datasets: [
            {
                data: [],
                backgroundColor: [],
                hoverBackgroundColor: []
            }
        ]
    };
    const [pieData, setPieData] = useState<ChartData<'pie'>>(initialPieData);
    const [projects, setProjects] = useState<any[]>([]);

    //Obtener número de projectos y requisitos por usuario
    useEffect(() => {
        const fetchProjectCount = async () => {
            try {
                const token = getToken();
                if (!token) {
                    throw new Error("Token not found");
                }
                const projectsCount = await getUserProjects();
                setProjectCount(projectsCount.length); //total de proyectos creados por el usuario
                //Datos para la gráfica
                const projectsByMonth =Array(12).fill(0);
                projects.forEach((project: { created: string | number | Date; }) => {
                    const month= new Date(project.created).getMonth();
                    projectsByMonth[month]++;
                });

                const data: ChartData = {
                    labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre' ,'Noviembre', 'Diciembre'],
                    datasets: [
                        {
                            label: 'Proyectos creados',
                            data: projectsByMonth,
                            fill: false,
                            backgroundColor: '#2f4860',
                            borderColor: '#2f4860',
                            tension: 0.4
                        }
                    ]
                };

                    const lineOptions: ChartOptions = {
                        indexAxis: 'y',
                        plugins: {
                            legend: {
                                labels: {
                                    color: '#495057'
                                }
                            }
                        },
                        scales: {
                            x: {
                                ticks: {
                                    color: '#495057'
                                },
                                grid: {
                                    color: '#ebedef'
                                }
                            },
                            y: {
                                ticks: {
                                    color: '#495057'
                                },
                                grid: {
                                    color: '#ebedef'
                                },
                                max: Math.max(...projectsByMonth)+1
                            }
                        }
                    };
            
                    setLineData(data);
                    setLineOptions(lineOptions);

            } catch (error) {   
                console.error('Error: ', error);
            }
        };
        fetchProjectCount();
    }, []);

    //obtener proyectos y requisitos

    useEffect(() => {

        const fetchProjectsWithRequirements = async () => {
            try {
                const token = getToken();
                if (!token) {
                    throw new Error("Token not found");

                }
                const response = await api.get('projects/user',
                    { withCredentials: true });
                const projects = response.data;
                const projectsWithRequirements = await Promise.all(projects.map(async (project: { _id: any; }) => {
                    const reqResponse = await api.get(`/requirements/all-requirements/${project._id}`, { withCredentials: true });
                    return { ...project, requirement: reqResponse.data.length };
                }));
                setProjects(projectsWithRequirements);

                //Calcular total de requisitos
                const totalReq = projectsWithRequirements.reduce((acc, project) => acc + project.requirement, 0);
                setTotalRequirements(totalReq);
                // Datos para gráfico pastel
                const pieData: ChartData<'pie'> = {
                    labels: projectsWithRequirements.map(project => project.nameProject),
                    datasets: [{
                        data: projectsWithRequirements.map(project => project.requirement),
                        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#F7464A'],
                        hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#F7464A']
                    }]
                };

                setPieData(pieData);
            } catch (error) {
                console.error('Error:', error);
            }
        };
        fetchProjectsWithRequirements();
    }, []);

    return (
        <div className="grid" style={{
            marginTop: '-20px',
            marginLeft: '-150px'
        }}>
            <div className="col-12 lg:col-6 xl:col-4">
                <div className="card mb-0">
                    <div className="flex justify-content-between mb-3">
                        <div>
                            <span className="block text-500 font-medium mb-3">Proyectos creados</span>
                            <div className="text-900 font-medium text-xl" >
                                <p>{projectCount}</p>
                            </div>
                        </div>
                        <div className="flex align-items-center justify-content-center bg-blue-100 border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                            <i className="pi pi-folder text-blue-500 text-xl" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-12 lg:col-6 xl:col-4">
                <div className="card mb-0">
                    <div className="flex justify-content-between mb-3">
                        <div>
                            <span className="block text-500 font-medium mb-3">Requisitos creados</span>
                            <div className="text-900 font-medium text-xl">{totalRequirements}</div>
                        </div>
                        <div className="flex align-items-center justify-content-center bg-orange-100 border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                            <i className="pi pi-book text-orange-500 text-xl" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-12 lg:col-6 xl:col-4">
                <div className="card mb-0">
                    <div className="flex justify-content-between mb-3">
                        <div>
                            <span className="block text-500 font-medium mb-3">Informes generados</span>
                            <div className="text-900 font-medium text-xl">0</div>
                        </div>
                        <div className="flex align-items-center justify-content-center bg-cyan-100 border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                            <i className="pi pi-inbox text-cyan-500 text-xl" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="col-12 xl:col-6">
                <div className="card">
                    <h5>Proyectos recientes</h5>
                    <DataTable value={projects} stripedRows paginator rows={8}>
                        <Column field="nameProject" header="Nombre" sortable style={{ width: '25%' }} />
                        <Column field="requirement" header="No. Requisitos" style={{ width: '10%' }} body={(rowData) => rowData.requirement} />
                    </DataTable>
                </div>
            </div>

            <div className="col-12 xl:col-6">
                <div className="card">
                    <h5>Proyectos creados</h5>
                    <Chart type="bar" data={lineData} options={lineOptions} />
                </div>
            </div>
            {/* <div className="col-12 xl:col-6">
                <div className="card">
                    <h5>Requisitos creados por proyecto</h5>
                    <Chart type="pie" data={pieData} options={lineOptions} />
                </div>
            </div> */}
        </div>
    );
};

export default Dashboard;