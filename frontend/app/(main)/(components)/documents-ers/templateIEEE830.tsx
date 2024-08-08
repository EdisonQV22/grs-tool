import React from "react";
import {Page, Text, View, Document, StyleSheet, } from "@react-pdf/renderer";

const styles = StyleSheet.create({
    page: {
        padding: 30,    
    },
    title:{
        fontSize: 25,
        textAlign: 'center',
        color: '#2E86C1',
        marginBottom: 20,
    },
    section: {
        margin: 10,
        padding: 10,
        flexGrow: 1
    },
    sectionTitle: {
        fontSize: 20,
        color: '#1F618D',
        marginBottom: 10,
      },
      text: {
        fontSize: 12,
        color: '#424949',
        marginBottom: 10,
      },
});


const TemplateIEEE830 = () => (
    <Document>
        <Page size="A4" style={styles.page}>
            <Text style={styles.title}>
                Documento de Especificación de Requisitos de Software
            </Text>
            <Text style={styles.sectionTitle}>
                {/* Nombre del Proyecto: {projectData.name} */}
            </Text>
            {/* {projectData.requirements.map((requirement, index) => (
        <View key={index}>
          <Text style={styles.sectionTitle}>
            {index + 1}. {requirement.title}
          </Text>
          <Text style={styles.text}>{requirement.description}</Text>
        </View>
      ))} */}
        </Page>
    </Document>
);

export default TemplateIEEE830;