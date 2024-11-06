import { Page, Font, Image, Text, View, Document, StyleSheet, PDFViewer, PDFDownloadLink } from "@react-pdf/renderer";
Font.registerHyphenationCallback(word => [word]);
//Importar fuentes
Font.register({
    family: "Montserrat",
    fonts: [
        { src: '/fonts/Montserrat-Regular.ttf', fontWeight: 'normal' }, // Regular
        { src: '/fonts/Montserrat-SemiBold.ttf', fontWeight: 600 }, // Semi-Bold
        { src: '/fonts/Montserrat-Bold.ttf', fontWeight: 'bold' }, // Bold
        { src: '/fonts/Montserrat-Italic.ttf', fontStyle: 'italic' }, // Italic
        { src: '/fonts/Montserrat-BoldItalic.ttf', fontWeight: 'bold', fontStyle: 'italic' }, // Bold Italic
        { src: '/fonts/Montserrat-Medium.ttf', fontWeight: 500 }, // Medium
    ],
});
// Estilos para el documento PDF
const styles = StyleSheet.create({
    page: {
        padding: 30,
        marginBottom: 30,
        paddingBottom: 65,
    },
    title: {
        fontSize: 18,
        fontFamily: "Montserrat",
        fontWeight: 600,
        textAlign: "right",
        alignContent: "flex-end",
        justifyContent: "flex-end",
        alignItems: "flex-end",
        color: "#605F5E",
        marginBottom: 40,
        marginHorizontal: 200,
        width: 310,
        // paddingTop: 100,
    },
    section: {
        margin: 10,
        padding: 10,
        flexGrow: 1,
    },
    sectionTitle: {
        fontSize: 24,
        fontFamily: "Montserrat",
        fontWeight: 500,
        color: "#605F5E",
        textAlign: "right",
        marginRight: 20,
        paddingLeft: 100,
        marginTop: 20,
        marginBottom: 10,
        paddingBottom: 140,
        nowrap: true,

    },
    textTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        fontFamily: "Montserrat",
        fontStyle: 'italic',
        color: "#605F5E",
        textAlign: "right",
        marginRight: 20,
        paddingLeft: 100,
        marginTop: 10,
        marginBottom: 10,
        nowrap: true,

    },
    text: {
        fontSize: 12,
        color: "#424949",
        marginBottom: 10,
    },
    textNormal: {
        fontSize: 12,
        fontFamily: "Montserrat",
        color: "#424949",
        textAlign: "justify",
        marginBottom: 10,
        marginLeft: 40,
        marginRight: 30,
    },
    textListItem: {
        fontSize: 12,
        fontFamily: "Montserrat",
        color: "#424949",
        textAlign: "justify",
        marginBottom: 10,
        marginLeft: 60,
        marginRight: 30,
    },
    textEditable: {
        fontSize: 12,
        fontFamily: "Montserrat",
        color: "#424949",

    },
    textProject: {
        fontSize: 14,
        fontFamily: "Montserrat",
        color: "#424949",
        fontWeight: 'bold',
        marginBottom: 15,
        marginLeft: 40,
    },
    textProject2: {
        fontSize: 12,
        fontFamily: "Montserrat",
        color: "#424949",
        fontWeight: 'bold',
        marginBottom: 15,
        marginLeft: 60,
    },
    textProject3: {
        fontSize: 12,
        fontFamily: "Montserrat",
        color: "#424949",
        fontWeight: 'bold',
        marginBottom: 15,
        marginLeft: 85,
    },
    textData: {
        fontSize: 12,
        color: "#424949",
        fontStyle: 'italic',
        fontFamily: "Montserrat",
        marginBottom: 10,
        textAlign: "right",
        marginRight: 20,
        paddingLeft: 100,
        nowrap: true,
    },
    header: {
        fontSize: 12,
        marginBottom: 20,
        //textAlign: 'center',
        color: 'grey',
    },
    header2: {
        fontSize: 12,
        marginBottom: 20,
        //textAlign: 'center',
        color: 'grey',
    },
    image: {
        marginVertical: 15,
        marginHorizontal: 100,
        width: 150,
        height: 50,
        paddingLeft: -50,
    },
    image3: {
        marginVertical: 15,
        marginHorizontal: 0,
        width: 150,
        height: 50,
        paddingLeft: 0,
    },
    textCis: {
        fontSize: 10,
        fontWeight: 'bold',
        fontFamily: "Montserrat",
        textAlign: "left",
        alignContent: "flex-end",
        justifyContent: "flex-end",
        alignItems: "flex-end",
        color: "#183462",
        width: 150,
        marginTop: -60,
        marginBottom: 40,
        marginRight: 20,
        marginHorizontal: 380,
        // nowrap: true,
    },
    table: {
        width: 'auto',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#bfbfbf',
        marginBottom: 20,
        marginLeft: 25,
        marginRight: 25,
    },
    tableRow: {
        flexDirection: 'row',
    },
    tableColTitle: {
        width: '100%',
        fontSize: 11,
        fontFamily: "Montserrat",
        backgroundColor: "#183462",
        color: 'white',
        fontWeight: 'bold',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#bfbfbf',
        padding: 8,
    },
    tableCol: {
        width: '40%',
        fontSize: 11,
        fontFamily: "Montserrat",
        backgroundColor: "#183462",
        color: 'white',
        fontWeight: 'bold',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#bfbfbf',
        padding: 8,
    },
    tableCol2: {
        width: '100%',
        fontSize: 11,
        fontFamily: "Montserrat",
        fontWeight: 'normal',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#bfbfbf',
        padding: 8,
    },
    tableCellHeader: {
        padding: 5,
    },
    tableCell: {
        fontSize: 10,
        padding: 5,
    },
    titleTable: {
        fontSize: 10,
        // fontWeight: 'bold',
        fontFamily: "Montserrat",
        color: "#000000",
        textAlign: "center",
        marginRight: 20,
        marginTop: 10,
        marginBottom: 10,
        nowrap: true,

    },
    actorName: {
        fontFamily: 'Montserrat',
        fontWeight: 'bold',
        fontSize: 12,
        color: "#424949",
    },
    actorDescription: {
        fontSize: 12,
        color: "#424949",
        fontFamily: "Montserrat",
    },
    row: {
        flexDirection: 'row',
        marginBottom: 5,
        marginLeft: 40,
        marginRight: 30,
    },
});
//Definición de la interfaz de actores
interface Actor {
    name: string;
    description: string;
}
//Definición de la interfaz para requisitos funcionales
interface FunctionalRequirement {
    _id: string;
    name: string;
    requirementID: string;
    description: string;
    priority: string;
    state: string;
    projectId: string;
    type: string;
    elicitationTechnique: {
        name: string;
        documents?: string[]; // Lista de documentos relacionados con la técnica de elicitación
    };
    actors: string[]; // Referencias a los actores
}

//Definición de la interfaz para requisitos no funcionales
interface NonFunctionalRequirement {
    _id: string;
    requirementID: string;
    description: string;
    priority: string;
    state: string;
    projectId: string;
    type: string;
    qualityAttribute: {
        name: string;
    };
}
function isFunctionalRequirement(requirement: FunctionalRequirement | NonFunctionalRequirement): requirement is FunctionalRequirement {
    return (requirement as FunctionalRequirement).elicitationTechnique !== undefined;
}

// Verificar si un requisito es no funcional
function isNonFunctionalRequirement(requirement: FunctionalRequirement | NonFunctionalRequirement): requirement is NonFunctionalRequirement {
    return (requirement as NonFunctionalRequirement).qualityAttribute !== undefined;
}
// Definición de la interfaz para los datos del proyecto
interface ProjectData {
    nameProject: string;
    objGeneral: string;
    objSpecific: string;
    created: Date;
    endDate: Date;
    user: string;
    actors: Actor[]; // Lista de actores del proyecto
    requirements: (FunctionalRequirement | NonFunctionalRequirement)[]; // Lista de requisitos (funcionales y no funcionales)
    perspective: string;
    functions: string[];
    limitations: string[];
}
interface userData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
}
interface TemplateISOIEC29148Props {
    projectData: ProjectData;
    userData: userData;
}
// Componente TemplateISOIEC29148 que recibe los datos del proyecto como props
const TemplateISOIEC29148: React.FC<TemplateISOIEC29148Props> = ({ projectData, userData }) => {
    const functionalRequirements = projectData.requirements.filter(isFunctionalRequirement);
    const nonFunctionalRequirements = projectData.requirements.filter(isNonFunctionalRequirement);
    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <Text style={styles.header} fixed>
                    <Image
                        style={styles.image}
                        src="/layout/images/logo_unl-dark.png"
                    />

                </Text>
                <Text style={styles.textCis}>Carrera de Ingenería en Sistemas / Computación</Text>
                <Text style={styles.title}>
                    [Documento de Especificación de Requisitos de Software - ISO/IEC 29148]
                </Text>

                <Text style={styles.sectionTitle}>
                    {projectData.nameProject}
                </Text>
                <Text style={styles.textTitle}>
                    Elaborado por:
                </Text>
                <Text style={styles.textData}>
                    {userData.firstName} {userData.lastName}
                </Text>
                <Text style={styles.textTitle}>
                    Fecha:
                </Text>
                <Text style={styles.textData}>
                    {new Date().toLocaleDateString()}
                </Text>
            </Page>
            {/* Nueva pagina */}
            <Page size="A4" style={styles.page}>
                <View style={styles.header2} fixed>
                    <Image
                        style={styles.image3}
                        src="/layout/images/logo_unl-dark.png"
                    />

                    <Text style={styles.textCis}>Carrera de Ingenería en Sistemas / Computación</Text>
                </View>
                <Text style={styles.textProject}>
                    Información del proyecto:
                </Text>
                {/* Tabla */}
                <View style={styles.table}>
                    <View style={styles.tableRow}>
                        <View style={styles.tableCol}>
                            <Text style={styles.tableCellHeader}>Nombre del proyecto:</Text>
                        </View>
                        <View style={styles.tableCol2}>
                            <Text style={styles.tableCellHeader}>{projectData.nameProject}</Text>
                        </View>
                    </View>
                    <View style={styles.tableRow}>
                        <View style={styles.tableCol}>
                            <Text style={styles.tableCellHeader}>Fecha de inicio:</Text>
                        </View>
                        <View style={styles.tableCol2}>
                            <Text style={styles.tableCellHeader}>{new Date(projectData.created).toLocaleDateString()}</Text>
                        </View>
                    </View>
                    <View style={styles.tableRow}>
                        <View style={styles.tableCol}>
                            <Text style={styles.tableCellHeader}>Fecha de finalización:</Text>
                        </View>
                        <View style={styles.tableCol2}>
                            <Text style={styles.tableCellHeader}>{new Date(projectData.endDate).toLocaleDateString()}</Text>
                        </View>
                    </View>
                    <View style={styles.tableRow}>
                        <View style={styles.tableCol}>
                            <Text style={styles.tableCellHeader}>Responsable:</Text>
                        </View>
                        <View style={styles.tableCol2}>
                            <Text style={styles.tableCellHeader}>{userData.firstName} {userData.lastName}</Text>
                        </View>
                    </View>
                    <View style={styles.tableRow}>
                        <View style={styles.tableCol}>
                            <Text style={styles.tableCellHeader}>Contacto:</Text>
                        </View>
                        <View style={styles.tableCol2}>
                            <Text style={styles.tableCellHeader}>{userData.email}</Text>
                        </View>
                    </View>
                </View>

                <Text style={styles.textProject}>
                    1. Introducción:
                </Text>
                <Text style={styles.textProject2}>
                    1.1 Propósito:
                </Text>
                <Text style={styles.textNormal}>
                    El proyecto {projectData.nameProject} tiene como objetivo general "{projectData.objGeneral}". Para ello, se han definido los siguientes objetivos específicos: {projectData.objSpecific}

                </Text>
                <Text style={styles.textProject2}>
                    1.2.1 Perspectiva del producto:
                </Text>
                <Text style={styles.textNormal}>
                    {projectData.perspective}
                </Text>
                <Text style={styles.textProject2}>
                    1.2.2 Funciones del producto:
                </Text>
                <Text style={styles.textNormal}>
                    Las principales funciones del producto son:
                </Text>
                {projectData.functions.map((funcion, index) => (
                    <Text key={index} style={styles.textListItem}>
                        -{'>    '} {funcion}
                    </Text>
                ))}
                <Text style={styles.textProject2}>
                    1.2.3 Características de los usuarios (actores):
                </Text>
                {/* Tabla de actores */}
                <View style={[styles.table, { width: '70%', justifyContent: 'center', marginLeft: 90 }]}>
                    <View style={styles.tableRow}>
                        <View style={[styles.tableColTitle]}>
                            <Text style={styles.tableCellHeader}>Nombre</Text>
                        </View>
                        <View style={[styles.tableColTitle]}>
                            <Text style={styles.tableCellHeader}>Características</Text>
                        </View>
                    </View>

                    {/* Renderizamos cada fila de datos en el map */}
                    {projectData.actors.map((actor, index) => (
                        <View key={index} style={[styles.tableRow]}>
                            <View style={[styles.tableCol2,]}>
                                <Text style={styles.tableCellHeader}>{actor.name}</Text>
                            </View>
                            <View style={[styles.tableCol2,]}>
                                <Text style={styles.tableCellHeader}>{actor.description}</Text>
                            </View>
                        </View>
                    ))}
                </View>
                <Text style={styles.textProject2}>
                    1.2.4 Limitaciones/Restricciones:
                </Text>
                {projectData.limitations.map((limitation, index) => (
                    <Text key={index} style={styles.textListItem}>
                        -{'>    '} {limitation}
                    </Text>
                ))}
                <Text style={styles.textProject}>
                    2. Requisitos específicos
                </Text>
                <Text style={styles.textProject2}>
                    2.1 Requisitos funcionales:
                </Text>
                {/* REQUISITOS FUNCIONALES Y NO FUNCIONALES */}
                {functionalRequirements.length > 0 ? (
                    functionalRequirements.map((requirement, index) => (

                        <View key={index}>
                            <Text style={styles.titleTable}>
                                Tabla {index + 1}. {requirement.requirementID}.
                            </Text>
                            <View style={styles.table}>
                                <View style={styles.tableRow}>
                                    <View style={styles.tableCol}>
                                        <Text style={styles.tableCellHeader}>ID:</Text>
                                    </View>
                                    <View style={styles.tableCol2}>
                                        <Text style={styles.tableCellHeader}>{requirement.requirementID}</Text>
                                    </View>
                                </View>
                                <View style={styles.tableRow}>
                                    <View style={styles.tableCol}>
                                        <Text style={styles.tableCellHeader}>Nombre del requisito:</Text>
                                    </View>
                                    <View style={styles.tableCol2}>
                                        <Text style={styles.tableCellHeader}>{requirement.name}</Text>
                                    </View>
                                </View>
                                <View style={styles.tableRow}>
                                    <View style={styles.tableCol}>
                                        <Text style={styles.tableCellHeader}>Descripción:</Text>
                                    </View>
                                    <View style={styles.tableCol2}>
                                        <Text style={styles.tableCellHeader}>{requirement.description}</Text>
                                    </View>
                                </View>
                                <View style={styles.tableRow}>
                                    <View style={styles.tableCol}>
                                        <Text style={styles.tableCellHeader}>Técnica de elicitación:</Text>
                                    </View>
                                    <View style={styles.tableCol2}>
                                        <Text style={styles.tableCellHeader}>{requirement.elicitationTechnique.name}</Text>
                                    </View>
                                </View>
                                <View style={styles.tableRow}>
                                    <View style={styles.tableCol}>
                                        <Text style={styles.tableCellHeader}>Prioridad:</Text>
                                    </View>
                                    <View style={styles.tableCol2}>
                                        <Text style={styles.tableCellHeader}>{requirement.priority}</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    ))
                ) : (
                    <Text style={styles.textProject}>No hay requisitos funcionales disponibles.</Text>
                )}
                <Text style={styles.textProject2}>
                    2.2 Atributos de calidad:
                </Text>
                {nonFunctionalRequirements.length > 0 ? (
                    nonFunctionalRequirements.map((requirement, index) => (
                        <View key={index}>
                            <Text style={styles.titleTable}>
                                Tabla {index + 1}. {requirement.requirementID}.
                            </Text>
                            <View style={styles.table}>
                                <View style={styles.tableRow}>
                                    <View style={styles.tableCol}>
                                        <Text style={styles.tableCellHeader}>ID:</Text>
                                    </View>
                                    <View style={styles.tableCol2}>
                                        <Text style={styles.tableCellHeader}>{requirement.requirementID}</Text>
                                    </View>

                                </View>
                                <View style={styles.tableRow}>
                                    <View style={styles.tableCol}>
                                        <Text style={styles.tableCellHeader}>Atributo de calidad/Categoría:</Text>
                                    </View>
                                    <View style={styles.tableCol2}>
                                        <Text style={styles.tableCellHeader}>{requirement.qualityAttribute.name}</Text>
                                    </View>
                                </View>
                                <View style={styles.tableRow}>
                                    <View style={styles.tableCol}>
                                        <Text style={styles.tableCellHeader}>Descripción:</Text>
                                    </View>
                                    <View style={styles.tableCol2}>
                                        <Text style={styles.tableCellHeader}>{requirement.description}</Text>
                                    </View>
                                </View>
                                <View style={styles.tableRow}>
                                    <View style={styles.tableCol}>
                                        <Text style={styles.tableCellHeader}>Prioridad:</Text>
                                    </View>
                                    <View style={styles.tableCol2}>
                                        <Text style={styles.tableCellHeader}>{requirement.priority}</Text>
                                    </View>

                                </View>
                            </View>
                            {/* <Text style={styles.text}>Estado: {requirement.state}</Text> */}
                        </View>
                    ))
                ) : (
                    <Text style={styles.textProject}>No hay requisitos no funcionales disponibles.</Text>
                )}
                <View style={{ height: 65 }} />
            </Page>
        </Document>
    );
}
export default TemplateISOIEC29148;
