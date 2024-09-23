import React from "react";
import { Page,Font, Image, Text, View, Document, StyleSheet, PDFViewer, PDFDownloadLink } from "@react-pdf/renderer";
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
  ],
});
// Estilos para el documento PDF
const styles = StyleSheet.create({
  page: {
    padding: 30,
  },
  title: {
    fontSize: 16,
    fontFamily: "Montserrat",
    fontWeight: 600,
    textAlign: "right",
    alignContent: "flex-end",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    color: "#605F5E",
    marginBottom: 20,
    marginHorizontal: 200,
    width:310,
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight:400,
    fontFamily: "Montserrat",
    color: "#605F5E",
    textAlign:"right",
    marginRight: 20,
    paddingLeft:100,
    marginTop: 20,
    marginBottom: 10,
    nowrap: true,

  },
  text: {
    fontSize: 12,
    color: "#424949",
    marginBottom: 10,
  },
  header: {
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
  image2: {
    marginVertical: 15,
    width: 150,
    height: 50,
    alignSelf: 'flex-end',
    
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
}
interface TemplateIEEE830Props {
  projectData: ProjectData;
}
// Componente TemplateIEEE830 que recibe los datos del proyecto como props
const TemplateIEEE830: React.FC<TemplateIEEE830Props> = ({ projectData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.header} fixed>
      <Image
        style={styles.image}
        src="/layout/images/logo_unl-dark.png"
        />
      </Text>
      <Text style={styles.title}>
      [Documento de Especificación de Requisitos de Software - ISO 830]
      </Text>
      
      <Text style={styles.sectionTitle}>
        {projectData.nameProject}
      </Text>
      <Text style={styles.text}>
        Objetivo General: {projectData.objGeneral}
      </Text>
      
      <Text style={styles.text}>
        Objetivos Específicos: {projectData.objSpecific}
      </Text>
      
      <Text style={styles.text}>
        Fecha de Creación: {new Date(projectData.created).toLocaleDateString()}
      </Text>
      <Text style={styles.text}>
      Fecha de Finalización: {new Date(projectData.endDate).toLocaleDateString()}
      </Text>
      <Text style={styles.text}>
        Usuario: {projectData.user}
      </Text>

      <Text style={styles.sectionTitle}>
        Actores del Proyecto:
      </Text>
      {projectData.actors.map((actor, index) => (
        <Text key={index} style={styles.text}>
          {index + 1}. {actor.name}: {actor.description}
        </Text>
      ))}

      <Text style={styles.sectionTitle}>
        Requisitos:
      </Text>
      {projectData.requirements.length > 0 ? (
        projectData.requirements.map((requirement, index) => (
          <View key={index}>
            <Text style={styles.sectionTitle}>
              {index + 1}. {requirement.requirementID} ({requirement.type})
            </Text>
            <Text style={styles.text}>{requirement.description}</Text>
            <Text style={styles.text}>Prioridad: {requirement.priority}</Text>
            <Text style={styles.text}>Estado: {requirement.state}</Text>

            {isFunctionalRequirement(requirement) && (
              <>
                <Text style={styles.text}>
                  Técnica de Elicitación: {requirement.elicitationTechnique.name}
                </Text>
                <Text style={styles.text}>
                  Actores Involucrados: {requirement.actors.join(", ")}
                </Text>
                {requirement.elicitationTechnique.documents && requirement.elicitationTechnique.documents.length > 0 && (
                  <Text style={styles.text}>
                    Documentos de Elicitación: {requirement.elicitationTechnique.documents.join(", ")}
                  </Text>
                )}
              </>
            )}

            {isNonFunctionalRequirement(requirement) && (
              <Text style={styles.text}>
                Atributo de Calidad: {requirement.qualityAttribute.name}
              </Text>
            )}
          </View>
        ))
      ) : (
        <Text style={styles.text}>No hay requisitos disponibles.</Text>
      )}
    </Page>
  </Document>
);

export default TemplateIEEE830;  
