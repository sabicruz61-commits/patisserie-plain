import { useCallback, useState } from 'react'; // Herramientas para recordar datos y funciones
import { View, Text, Image, FlatList, Pressable, Button, StyleSheet } from 'react-native'; // Cajas, texto, fotos, listas, botones y estilos
import { router, useFocusEffect } from 'expo-router'; // Cambiar de pantalla y detectar cuándo entras
import { supabase } from '../lib/supabase'; // Mi conexión con la base de datos

export default function Pasteles() { // Crea la pantalla Pasteles
  const [pasteles, setPasteles] = useState<any[]>([]); // Guarda la lista; empieza vacía
  const [elegido, setElegido] = useState<any>(null); // Guarda el pastel tocado; empieza sin ninguno

  async function cargar() { // Función que espera respuesta de internet
    const { data } = await supabase.from('productos').select('*'); // Pide todo lo de la tabla productos
    setPasteles(data ?? []); // Guarda lo recibido; si no llega nada, lista vacía
  } // Termina la función
  useFocusEffect(useCallback(() => { cargar(); }, [])); // Carga cada vez que entras a la pestaña

  if (elegido) { // Si toqué un pastel, muestra su detalle
    return ( // Esto se dibuja
      <View style={styles.fondo}>{/* Caja principal */}
        {elegido.imagen_url ? <Image source={{ uri: elegido.imagen_url }} style={styles.fotoGrande} /> : null}{/* Foto, solo si tiene */}
        <Text style={styles.titulo}>{elegido.nombre}</Text>{/* Nombre */}
        <Text>{elegido.descripcion}</Text>{/* Descripción */}
        <Text style={styles.titulo}>${elegido.precio}</Text>{/* Precio */}
        <Button title="Ir a pedir" color="#B8806C" onPress={() => router.push('/pedido')} />{/* Va a Pedir */}
        <Button title="Regresar" color="#999" onPress={() => setElegido(null)} />{/* Cierra el detalle */}
      </View>
    ); // Termina el detalle
  } // Termina el if

  return ( // Si no toqué ninguno, muestra la lista
    <View style={styles.fondo}>{/* Caja principal */}
      <Text style={styles.titulo}>Para su exquisita selección</Text>{/* Título */}
      <FlatList // Dibuja una lista
        data={pasteles} // Los datos que muestra
        numColumns={2} // En dos columnas
        keyExtractor={(item) => String(item.id)} // Identifica cada pastel por su id
        renderItem={({ item }) => ( // Cómo se dibuja cada uno
          <Pressable style={styles.tarjeta} onPress={() => setElegido(item)}>{/* Tarjeta que se puede tocar */}
            {item.imagen_url ? <Image source={{ uri: item.imagen_url }} style={styles.foto} /> : null}{/* Foto */}
            <Text>{item.nombre}</Text>{/* Nombre */}
            <Text>${item.precio}</Text>{/* Precio */}
          </Pressable>
        )} // Termina el diseño de cada pastel
      />
    </View>
  ); // Termina la lista
} // Termina la pantalla

const styles = StyleSheet.create({ // Aquí van los diseños
  fondo: { flex: 1, backgroundColor: '#CDE8E1', padding: 16, paddingTop: 40 }, // Fondo menta que llena la pantalla
  titulo: { fontSize: 24, fontFamily: 'serif', marginVertical: 10 }, // Letra grande de los títulos
  tarjeta: { width: '48%', margin: '1%', backgroundColor: 'white', borderRadius: 16, padding: 10 }, // Tarjeta blanca redondeada
  foto: { width: '100%', height: 120, borderRadius: 12 }, // Foto pequeña
  fotoGrande: { width: '100%', height: 280, borderRadius: 20 }, // Foto del detalle
}); // Termina los estilos
