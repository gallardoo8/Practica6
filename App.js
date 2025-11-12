import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert
} from 'react-native';

export default function App() {
  const [tarea, setTarea] = useState('');
  const [listaTareas, setListaTareas] = useState([]);

  // Función para agregar una tarea
  const agregarTarea = () => {
    if (tarea.trim() === '') {
      Alert.alert('Error', 'Por favor escribe una tarea');
      return;
    }

    const nuevaTarea = {
      id: Date.now().toString(),
      texto: tarea
    };

    setListaTareas([...listaTareas, nuevaTarea]);
    setTarea(''); // Limpiar el campo de texto
  };

  // Función para eliminar una tarea
  const eliminarTarea = (id) => {
    Alert.alert(
      'Eliminar Tarea',
      '¿Estás seguro de eliminar esta tarea?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Eliminar',
          onPress: () => {
            setListaTareas(listaTareas.filter(item => item.id !== id));
          },
          style: 'destructive'
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4A90E2" />
      
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.headerText}>📝 Lista de Tareas</Text>
        <Text style={styles.contadorText}>
          {listaTareas.length} {listaTareas.length === 1 ? 'tarea' : 'tareas'}
        </Text>
      </View>

      {/* Sección de entrada */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe una tarea..."
          placeholderTextColor="#999"
          value={tarea}
          onChangeText={setTarea}
          onSubmitEditing={agregarTarea}
          returnKeyType="done"
        />
        <TouchableOpacity 
          style={styles.botonAgregar} 
          onPress={agregarTarea}
          activeOpacity={0.7}
        >
          <Text style={styles.textoBotonAgregar}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de tareas usando map */}
      <ScrollView 
        style={styles.listaContainer}
        showsVerticalScrollIndicator={false}
      >
        {listaTareas.length === 0 ? (
          <View style={styles.listVaciaContainer}>
            <Text style={styles.listVaciaTexto}>
              No hay tareas pendientes
            </Text>
            <Text style={styles.listVaciaSubtexto}>
              ¡Agrega una tarea para comenzar!
            </Text>
          </View>
        ) : (
          listaTareas.map((item, index) => (
            <View key={item.id} style={styles.tareaItem}>
              <View style={styles.tareaContenido}>
                <View style={styles.numeroContainer}>
                  <Text style={styles.numeroTexto}>{index + 1}</Text>
                </View>
                <Text style={styles.tareaTexto}>{item.texto}</Text>
              </View>
              <TouchableOpacity
                style={styles.botonEliminar}
                onPress={() => eliminarTarea(item.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.textoBotonEliminar}>✕</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#4A90E2',
    padding: 20,
    paddingTop: 30,
    paddingBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  contadorText: {
    fontSize: 14,
    color: '#E8F1FC',
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  input: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  botonAgregar: {
    backgroundColor: '#4A90E2',
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  textoBotonAgregar: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  listaContainer: {
    flex: 1,
    padding: 20,
  },
  listVaciaContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  listVaciaTexto: {
    fontSize: 18,
    color: '#999',
    fontWeight: '600',
    marginBottom: 8,
  },
  listVaciaSubtexto: {
    fontSize: 14,
    color: '#BBBBBB',
  },
  tareaItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  tareaContenido: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  numeroContainer: {
    backgroundColor: '#4A90E2',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  numeroTexto: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  tareaTexto: {
    fontSize: 16,
    color: '#333',
    flex: 1,
    flexWrap: 'wrap',
  },
  botonEliminar: {
    backgroundColor: '#FF6B6B',
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  textoBotonEliminar: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
