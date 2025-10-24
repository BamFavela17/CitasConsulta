import react from "react";
import { Text, View, StyleSheet, Pressable } from "react-native";
import { formatearFecha } from '../helpers'

const Paciente = ({ 
  item, 
  setModalVisible, 
  setPaciente,
  pacienteEditar, 
  pacienteEliminar,
  setModalPaciente,
}) => {
  const { paciente, fecha, id } = item;

  return (
    <Pressable
    onLongPress={() => {
      setModalPaciente(true)
      setPaciente(item)
    }}
    >
    <View style={styles.contenedor}>
      <Text style={styles.label}>Paciente:</Text>
      <Text style={styles.texto}>{paciente}</Text>
      <Text style={styles.fecha}>{formatearFecha(fecha)}</Text>

      <View style={styles.contenedorBotones}>
        <Pressable 
        style={[styles.btn, styles.btnEditar]}
        onLongPress={() => {
            setModalVisible(true)
            pacienteEditar(id)
        }}
        
        >
          <Text style={styles.btnTexto}>Editar</Text>
        </Pressable>

        <Pressable 
        style={[styles.btn, styles.btnEliminar]}
        onLongPress={() => pacienteEliminar(id)}
        >
          <Text style={styles.btnTexto}>Eliminar</Text>
        </Pressable>
      </View>
    </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: "#fff",
    padding: 20,
    borderBottomColor: "#94a3B8",
    borderBottomWidth: 1,
    marginBottom: 5,
  },
  label: {
    color: "#374151",
    textTransform: "uppercase",
    fontWeight: "700",
  },
  texto: {
    color: "#6d28d9",
    fontSize: 24,
    marginBottom: 10,
    fontWeight: "700",
  },
  fecha: {
    color: "#374151",
  },
  contenedorBotones: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  btnEliminar: {
    backgroundColor: "#EF4444",
    padding: 10,
    borderRadius: 10,
  },
  btnEditar: {
    backgroundColor: "#F59E0B",
  },
  btnTexto: {
    textTransform: 'uppercase',
    fontWeight: '700',
    fontSize: 12,
    color: '#fff'
  },
  btn:{
    paddingVertical: 5,
    paddingHorizontal: 20,
    borderRadius: 5,
  }
});
export default Paciente;
