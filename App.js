import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  FlatList,
  Alert,
  Modal,
} from "react-native";
// importacion de componentes
import Formulario from "./src/Components/Formulario";
import Paciente from "./src/Components/Paciente";
import InfromacionPaciente from "./src/Components/InformacionPaciente";

export default function App() {
  // states de la app
  const [modalVisible, setModalVisible] = React.useState(false);
  const [pacientes, setPacientes] = useState([]);
  const [paciente, setPaciente] = useState({});
  const [modalPaciente, setModalPaciente] = useState(false);

  // funcion buscar paciente
  const pacienteEditar = (id) => {
    const pacienteEditar = pacientes.filter((paciente) => paciente.id === id);
    setPaciente(pacienteEditar[0]);
  };

  // funcion eliminar paciente
  const pacienteEliminar = (id) => {
    Alert.alert(
      "Deceas eliminar este paciente?",
      "Un paciente eliminado no se puede recuperar",
      [
        { text: "Cancelar" },
        {
          text: "Si, Eliminar",
          onPress: () => {
            const pacientesActualizados = pacientes.filter(
              (pacientesState) => pacientesState.id !== id
            );
            setPacientes(pacientesActualizados);
          },
        },
      ]
    );
  };

  // cerrar el modal
  const cerrarModal = () => {
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Administracion de citas</Text>
      <Text style={styles.subtitle}>Veterinaria</Text>

      <Pressable
        onPress={() => {
          setPaciente({});
          setModalVisible(true);
        }}
        style={styles.btn}
      >
        <Text style={styles.btnTexto}>Nueva cita</Text>
      </Pressable>

      {pacientes.length === 0 ? (
        <Text style={styles.noPacientes}>No hay pacientes aun.</Text>
      ) : (
        <FlatList
          style={styles.listado}
          data={pacientes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => {
            return (
              <Paciente
                item={item}
                setModalVisible={setModalVisible}
                setPaciente={setPaciente}
                pacienteEditar={pacienteEditar}
                pacienteEliminar={pacienteEliminar}
                setModalPaciente={setModalPaciente}
              />
            );
          }}
        />
      )}
      {modalVisible && (
        <Formulario
          cerrarModal={cerrarModal}
          setPacientes={setPacientes}
          pacientes={pacientes}
          paciente={paciente}
          setPaciente={setPaciente}
        />
      )}

      <Modal visible={modalPaciente} animationType="fade">
        <InfromacionPaciente
          paciente={paciente}
          setPaciente={setPaciente}
          setModalPaciente={setModalPaciente}
        />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#dbd9d9ff",
    marginTop: 40,
  },
  btn: {
    backgroundColor: "#6D28D9",
    padding: 15,
    marginTop: 15,
    borderRadius: 10,
    marginHorizontal: 60,
  },
  btnTexto: {
    textAlign: "center",
    fontSize: 20,
    color: "#ffffff",
    fontWeight: "900",
  },
  title: {
    textAlign: "center",
    fontSize: 30,
    color: "#374151",
    fontWeight: "600",
  },
  subtitle: {
    fontWeight: "900",
    color: "#6D28D9",
    textAlign: "center",
  },
  noPacientes: {
    marginTop: 40,
    textAlign: "center",
    fontSize: 24,
    fontWeight: 600,
  },
  listado: {
    marginTop: 50,
    marginHorizontal: 30,
  },
});
