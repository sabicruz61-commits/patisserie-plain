import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

// Foto guardada dentro del proyecto
const FOTO = require('../../assets/images/foto.jpg');

export default function Bienvenida() {
  return (
    <LinearGradient colors={['#CDE8E1', '#FFFFFF']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.contenido}>
        <Text style={styles.titulo}>Patisserie Plain</Text>
        <Text style={styles.lema}>Creando momentos un dulce a la vez</Text>

        <View style={styles.marcoFoto}>
          <Image source={FOTO} style={styles.foto} resizeMode="cover" />
          <LinearGradient colors={['#CDE8E1', 'transparent']} style={styles.arriba} />
          <LinearGradient colors={['transparent', '#FFFFFF']} style={styles.abajo} />
        </View>

        <View style={styles.puntos}>
          <View style={[styles.punto, styles.puntoActivo]} />
          <View style={styles.punto} />
          <View style={styles.punto} />
        </View>

        <Pressable style={styles.ancho} onPress={() => router.push('/pasteles')}>
          <LinearGradient colors={['#E8BBA8', '#B8806C']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.boton}>
            <Text style={styles.botonTexto}>Explore Treats</Text>
          </LinearGradient>
        </Pressable>
        <Pressable onPress={() => router.push('/pasteles')}>
          <Text style={styles.saltar}>Skip</Text>
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  contenido: { flex: 1, alignItems: 'center', paddingVertical: 20 },
  titulo: { fontSize: 34, fontFamily: 'serif', color: '#222' },
  lema: { color: '#777', marginTop: 6 },
  marcoFoto: { flex: 1, width: '100%', marginVertical: 20, overflow: 'hidden' },
  foto: { position: 'absolute', width: '100%', height: '100%' },
  arriba: { position: 'absolute', top: 0, width: '100%', height: 80 },
  abajo: { position: 'absolute', bottom: 0, width: '100%', height: 80 },
  puntos: { flexDirection: 'row', gap: 6, marginBottom: 20 },
  punto: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#ddd' },
  puntoActivo: { width: 22, backgroundColor: '#E8BBA8' },
  ancho: { width: '85%' },
  boton: { borderRadius: 30, paddingVertical: 16, alignItems: 'center' },
  botonTexto: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  saltar: { color: '#666', marginTop: 14 },
});