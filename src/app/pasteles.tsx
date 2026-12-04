import { useCallback, useState } from 'react';
import { View, Text, Image, FlatList, Pressable, Button, StyleSheet } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { supabase } from '../lib/supabase';

export default function Pasteles() {
  const [pasteles, setPasteles] = useState<any[]>([]);
  const [elegido, setElegido] = useState<any>(null);

  // Trae los pasteles de Supabase
  async function cargar() {
    const { data } = await supabase.from('productos').select('*');
    setPasteles(data ?? []);
  }
  useFocusEffect(useCallback(() => { cargar(); }, []));

  // Detalle del pastel que toqué
  if (elegido) {
    return (
      <View style={styles.fondo}>
        {elegido.imagen_url ? <Image source={{ uri: elegido.imagen_url }} style={styles.fotoGrande} resizeMode="contain" /> : null}
        <Text style={styles.titulo}>{elegido.nombre}</Text>
        <Text>{elegido.descripcion}</Text>
        <Text style={styles.titulo}>${elegido.precio}</Text>
        <Button title="Ir a pedir" color="#B8806C" onPress={() => router.push('/pedido')} />
        <Button title="Regresar" color="#999" onPress={() => setElegido(null)} />
      </View>
    );
  }

  // Lista en dos columnas
  return (
    <View style={styles.fondo}>
      <Text style={styles.titulo}>Para su exquisita selección</Text>
      <FlatList
        data={pasteles}
        numColumns={2}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable style={styles.tarjeta} onPress={() => setElegido(item)}>
            {item.imagen_url ? <Image source={{ uri: item.imagen_url }} style={styles.foto} resizeMode="contain" /> : null}
            <Text style={styles.nombre}>{item.nombre}</Text>
            <Text style={styles.ingredientes}>{item.descripcion}</Text>
            <Text style={styles.nombre}>${item.precio}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: '#CDE8E1', padding: 16, paddingTop: 40 },
  titulo: { fontSize: 24, fontFamily: 'serif', marginVertical: 10 },
  tarjeta: { width: '48%', margin: '1%', backgroundColor: 'white', borderRadius: 16, padding: 10 },
  foto: { width: '100%', height: 120 },
  fotoGrande: { width: '100%', height: 280 },
  nombre: { fontWeight: 'bold', marginTop: 4 },
  ingredientes: { color: '#777', fontSize: 12 },
});