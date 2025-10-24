import React, { useState, useEffect } from "react";
import {
  Modal,
  Pressable,
  Text,
  View,
  StyleSheet,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

const formatDate = (date) => {
  return date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const Formulario = ({
  modalVisible,
  cerrarModal,
  pacientes,
  setPacientes,
  paciente: pacienteObj,
  setPaciente: setPacienteApp,
}) => {
  const [id, setid] = useState(null);
  const [paciente, setPaciente] = useState("");
  const [propietario, setPropietario] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [fecha, setFecha] = useState(new Date());
  const [sintomas, setSintomas] = useState("");

  useEffect(() => {
    if (Object.keys(pacienteObj).length > 0) {
      setid(pacienteObj.id);
      setPaciente(pacienteObj.paciente);
      setPropietario(pacienteObj.propietario);
      setEmail(pacienteObj.email);
      setTelefono(pacienteObj.telefono);
      setFecha(pacienteObj.fecha ? new Date(pacienteObj.fecha) : new Date());
      setSintomas(pacienteObj.sintomas);
    }
  }, [pacienteObj]);

  const handleCita = () => {
    // validacion
    if ([paciente, propietario, email, fecha, sintomas].includes("")) {
      Alert.alert("Error", "Todos los campos son obligatorios");
      return;
    }

    const nuevoPaciente = {
      paciente,
      propietario,
      email,
      telefono,
      fecha,
      sintomas,
    };

    if (id) {
      // editando
      nuevoPaciente.id = id;
      const pacientesActualizados = pacientes.map((pacienteState) =>
        pacienteState.id === nuevoPaciente.id ? nuevoPaciente : pacienteState
      );
      setPacientes(pacientesActualizados);
    } else {
      // creando
      nuevoPaciente.id = Date.now();
      setPacientes([...pacientes, nuevoPaciente]);
    }

    cerrarModal();
    setid(null);
    setPaciente("");
    setPropietario("");
    setEmail("");
    setTelefono("");
    setFecha(new Date());
    setSintomas("");
    setPacienteApp({});
  };

  const [isDatePickerVisible, setDatePickerVisible] = useState(false);

  const handleDateChange = (event, selectedDate) => {
    setDatePickerVisible(Platform.OS === "ios");
    if (selectedDate) {
      setFecha(selectedDate);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Modal animationType="slide" visible={modalVisible}>
        <View style={styles.contenido}>
          <Text style={styles.titulo}>
            {pacienteObj.id ? "Editar" : "Nueva"} {""}
            <Text style={styles.tituloBold}>Cita</Text>
          </Text>

          <ScrollView>
            <Pressable
              style={styles.btnCerrar}
              onLongPress={() => {
                cerrarModal();
                setPacienteApp({});
                setPaciente("");
                setPropietario("");
                setEmail("");
                setTelefono("");
                setFecha(new Date());
                setSintomas("");
              }}
            >
              <Text style={styles.btnCerrarTexto}>X Cancelar</Text>
            </Pressable>

            <View style={styles.campo}>
              <Text style={styles.label}>Nombre del Paciente</Text>
              <TextInput
                style={styles.input}
                placeholder="Nombre Paciente"
                placeholderTextColor={"#666"}
                value={paciente}
                onChangeText={setPaciente}
              />
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Nombre del Propietario</Text>
              <TextInput
                style={styles.input}
                placeholder="Nombre Propietario"
                placeholderTextColor={"#666"}
                value={propietario}
                onChangeText={setPropietario}
              />
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Email de Contacto</Text>
              <TextInput
                style={styles.input}
                placeholder="Email Contacto"
                placeholderTextColor={"#666"}
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Telefono del Propietario</Text>
              <TextInput
                style={styles.input}
                placeholder="Telefono Propietario"
                placeholderTextColor={"#666"}
                keyboardType="phone-pad"
                maxLength={10}
                value={telefono}
                onChangeText={setTelefono}
              />
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Fecha Alta</Text>

              {/* Botón/Input que activa el selector */}
              <Pressable onPress={() => setDatePickerVisible(true)}>
                <TextInput
                  style={styles.input}
                  value={formatDate(fecha)} // Muestra la fecha formateada
                  editable={false} // Hace que el input no se pueda escribir
                  placeholder="Selecciona la Fecha"
                />
              </Pressable>

              {/* Muestra el selector de fecha si isDatePickerVisible es true */}
              {(isDatePickerVisible || Platform.OS === "ios") && (
                <DateTimePicker
                  testID="dateTimePicker"
                  value={fecha}
                  mode="date" // Modo solo fecha
                  is24Hour={true}
                  display={Platform.OS === "ios" ? "spinner" : "default"} // Estilo nativo
                  onChange={handleDateChange}
                  style={
                    Platform.OS === "ios"
                      ? {
                          backgroundColor: "white",
                          marginTop: 10,
                          borderRadius: 10,
                        }
                      : null
                  }
                />
              )}
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Síntomas</Text>
              <TextInput
                style={[styles.input, styles.sintomasInput]} // Estilo adicional para el área de texto
                placeholder="Describe los Síntomas"
                placeholderTextColor={"#666"}
                multiline={true} // Habilita múltiples líneas
                numberOfLines={4} // Altura inicial
                textAlignVertical="top" // Alinea el texto en la parte superior en Android
                value={sintomas}
                onChangeText={setSintomas}
              />
            </View>

            <Pressable style={styles.btnNuevaCita} onPress={handleCita}>
              <Text style={styles.btnNuevaCitaTexto}>
                {pacienteObj.id ? "Editar" : "Agragar"} Paciente
              </Text>
            </Pressable>

            {/* Espacio extra al final para que el último campo no quede pegado al borde/teclado */}
            <View style={{ height: 50 }} />
          </ScrollView>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  // Estilos mejorados
  contenido: {
    backgroundColor: "#630588ff",
    flex: 1,
  },
  btnCerrar: {
    padding: 15,
    marginVertical: 20,
    marginHorizontal: 30,
    backgroundColor: "#5605daff",
    borderRadius: 10,
  },
  btnCerrarTexto: {
    color: "#ffffff",
    fontWeight: "900",
    textAlign: "center",
    fontSize: 20,
    textTransform: "uppercase",
  },
  titulo: {
    fontSize: 30,
    fontWeight: "400",
    textAlign: "center",
    marginTop: 40, // Espacio superior para iOS
    marginBottom: 10,
    color: "#ffffff",
  },
  tituloBold: {
    fontWeight: "900",
  },
  campo: {
    marginTop: 10,
    marginHorizontal: 20,
    marginBottom: 10,
  },
  label: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
  },
  btnNuevaCita: {
    marginVertical: 40,
    backgroundColor: "#F59E0B",
    paddingVertical: 15,
    marginHorizontal: 30,
    borderRadius: 10,
  },
  btnNuevaCitaTexto: {
    color: "#5605daff",
    textAlign: "center",
    textTransform: "uppercase",
    fontSize: 16,
    fontWeight: 900,
  },
  sintomasInput: {
    height: 100,
  },
});

export default Formulario;
