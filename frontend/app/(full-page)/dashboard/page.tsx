'use client';
import { Button } from 'primereact/button';
import { Chart } from 'primereact/chart';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Menu } from 'primereact/menu';
import React, { useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChartData, ChartOptions } from 'chart.js';
import api from '../../../api';
import { getUserProjects } from '../../../api';
import { getToken } from '../../../utils/helper';
import { Dropdown } from 'primereact/dropdown';

const Dashboard = () => {
    const [projectCount, setProjectCount] = useState(0);
    const [totalRequirements, setTotalRequirements] = useState(0);
    const [totalReports, setTotalReports] = useState(0);
    const [lineData, setLineData] = useState<ChartData<'line'>>({} as ChartData<'line'>);
    const [lineOptions, setLineOptions] = useState<ChartOptions>({});
    const [viewBy, setViewBy] = useState('month');
    const viewOptions = [
        { label: 'Por Mes', value: 'month' },
        { label: 'Por Año', value: 'year' }
    ];
    const [pieData, setPieData] = useState<ChartData<'pie'>>({
        labels: [],
        datasets: [{
            data: [],
            backgroundColor: [],
            hoverBackgroundColor: []
        }]
    });
    const [projects, setProjects] = useState<any[]>([]);

    //Obtener número de projectos y requisitos por usuario
    useEffect(() => {
        const fetchProjectCount = async () => {
            try {
                const token = getToken();
                if (!token) {
                    throw new Error("Token not found");
                }
                const response = await api.get('projects/user', 
                { 
                    headers:{
                        'Authorization': `Bearer ${token}`
                    } 
                });
                const projects = response.data;
                setProjectCount(projects.length);
                const validProjects = projects.filter((project: { created: any; }) => project.created);
                if (viewBy === 'month') {
                    //Datos para la gráfica de proyectos creados
                    const projectsByMonth = Array(12).fill(0);
                    projects.forEach((project: { created: string | number | Date; }) => {
                        const month = new Date(project.created).getMonth();
                        projectsByMonth[month]++;
                    });

                    const data: ChartData<'line'> = {
                        labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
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

                    const options: ChartOptions = {
                        //indexAxis: 'y',  //para cambiar la orientación del eje de manera vertical
                        indexAxis: 'x', //para cambiar la orientación del eje de manera horizontal
                        plugins: {
                            legend: {
                                display: false // Oculta la leyenda
                            },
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
                                max: Math.max(...projectsByMonth) + 1
                            }
                        }
                    };

                    setLineData(data);
                    setLineOptions(options);
                }else{
                    //Datos para la gráfica de proyectos creados por año
                const projectsByYear :{ [key: string]: number } = {};
                validProjects.forEach((project: { created: string | number | Date }) => {
                    const year = new Date(project.created).getFullYear();
                    if (!projectsByYear[year]) {
                        projectsByYear[year] = 0;
                    }
                    projectsByYear[year]++;
                });


                const currentYear = new Date().getFullYear();
                const years = Array.from({ length: currentYear - Math.min(...Object.keys(projectsByYear).map(Number)) + 1 }, (_, i) => i + Math.min(...Object.keys(projectsByYear).map(Number)));
                const data: ChartData<'line'> = {
                    labels: years,
                    datasets: [
                        {
                            label: 'Proyectos creados',
                            data: years.map(year => projectsByYear[year]||0),
                            
                            backgroundColor: '#2f4860',
                            borderColor: '#2f4860',
                            tension: 0.4
                        }
                    ]
                };

                    const options: ChartOptions = {
                        //indexAxis: 'y',  //para cambiar la orientación del eje de manera vertical
                        indexAxis: 'x', //para cambiar la orientación del eje de manera horizontal
                        plugins: {
                            legend: {
                                display: false // Oculta la leyenda
                            },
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
                                min: 0,
                                max: Math.max(...Object.values(projectsByYear))+1
                            }
                        }
                    };
            
                    setLineData(data);
                    setLineOptions(options);
                }


            } catch (error) {
                console.error('Error: ', error);
            }
        };
        fetchProjectCount();
    }, [viewBy]);

    //obtener proyectos y requisitos

    useEffect(() => {
        const fetchProjectsWithRequirements = async () => {
            try {
                const token = getToken();
                if (!token) {
                    throw new Error("Token not found");

                }
                const response = await api.get('projects/user',
                    { 
                        headers:{
                            'Authorization': `Bearer ${token}`
                        }
                     });
                const projects = response.data;
                console.log('projects:', projects);
                const projectsWithRequirements = await Promise.all(projects.map(async (project: { _id: string; }) => {
                    const reqResponse = await api.get(`/requirements/all-requirements/${project._id}`, { 
                        headers:{
                            'Authorization': `Bearer ${token}`
                        }
                     });
                    const requirements = reqResponse.data;
                    //Para reportes
                    const reportsResponse = await api.get(`/reports/all-reports/${project._id}`, { 
                        headers:{  
                            'Authorization': `Bearer ${token}`
                         }
                     });
                    const reportsCount = reportsResponse.data.length;

                    return { ...project, requirement: reqResponse.data.length, reports: reportsCount };
                }));
                console.log('Projects with requirements:', projectsWithRequirements); // Verifica los datos aquí
                setProjects(projectsWithRequirements);

                // Calcular total de requisitos y informes
                const totalReq = projectsWithRequirements.reduce((acc, project) => acc + project.requirement, 0);
                const totalRep = projectsWithRequirements.reduce((acc, project) => acc + project.reports, 0);
                setTotalRequirements(totalReq);
                setTotalReports(totalRep);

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

    const pieOptions = {
        plugins: {
            legend: {
                display: false // Oculta la leyenda
            },
        }
    };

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
                            {/* <div className="text-900 font-medium text-xl">{totalReports}</div> */}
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
                    <DataTable value={projects} stripedRows paginator rows={3} emptyMessage="No se encontraron proyectos.">
                        <Column field="nameProject" header="Nombre" sortable style={{ width: '25%' }} />
                        <Column field="requirement" header="No. Requisitos" 
                        style={{ 
                            textAlign: 'center',
                            width: '10%',
                            
                        }} body={(rowData) => rowData.requirement} />
                    </DataTable>
                </div>
            </div>

            <div className="col-12 xl:col-6">
                <div className="card">
                <Dropdown value={viewBy} options={viewOptions} onChange={(e) => setViewBy(e.value)} placeholder="Seleccionar vista" />
                {viewBy === 'month' && (
                    <h5 style={{
                        marginBottom: '10px',
                        fontSize: '15px',
                        justifyContent: 'center',
                        textAlign: 'center',
                        fontWeight: 'bold'
                    }}>Proyectos creados por mes</h5>
                )}
                {viewBy === 'year' && (
                    <h5 style={{
                        marginBottom: '10px',
                        fontSize: '15px',
                        justifyContent: 'center',
                        textAlign: 'center',
                        fontWeight: 'bold'
                    }}>Proyectos creados por año</h5>
                )}
                    <Chart type="line" data={lineData} options={lineOptions} />
                </div>
            </div>
            <div className="col-12 xl:col-5">
                <div className="card">
                    <h5>Requisitos creados por proyecto</h5>
                    <Chart type="pie" data={pieData} options={pieOptions} style={{
                    marginTop: '40px'
                }} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;