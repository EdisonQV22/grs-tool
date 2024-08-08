import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#FFF",
    padding: "10",
  },
  section: {
    margin: "10",
    padding: "10",
    flexGrow: "1",
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
  },
  heading: {
    fontSize: 18,
    marginBottom: 10,
  },
  text: {
    fontSize: 12,
    marginBottom: 5,
  },
});

const templateIEEE830Pdf = ({ data }) => {
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.title}>{data.documentTitle}</Text>
        <Text style={styles.heading}>Información del proyecto:</Text>
        <Text style={styles.text}>{data.projectData}</Text>
        <Text style={styles.heading}>Miembros del proyecto</Text>
        {data.Members.map((member, index) => (
          <Text key={index} style={styles.text}>
            {member}
          </Text>
        ))}
        <Text style={styles.heading}>Requisitos Funcionales</Text>
        {data.functionalRequirements.map((req, index) => (
          <Text key={index} style={styles.text}>
            {req}
          </Text>
        ))}
        <Text style={styles.heading}>Requisitos No Funcionales</Text>
        {data.nonFunctionalRequirements.map((req, index) => (
          <Text key={index} style={styles.text}>
            {req}
          </Text>
        ))}
      </View>
    </Page>
  </Document>;
};

export default templateIEEE830Pdf;
