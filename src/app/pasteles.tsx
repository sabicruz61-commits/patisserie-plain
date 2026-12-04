import { useCallback, useState } from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { supabase } from '../lib/supabase';

export default function Pasteles() {
    const [pasteles, setPasteles] = useState<any[]>([]); // Lista de pasteles
    const [mensaje, setMensaje] = useState('Cargando...');

    async function cargar() {
        const { data, error } = await supabase.from('productos').select('*');
        if (error) {
            setMensaje('Error: ' + error.message);
        } else {
            setPasteles(data);
            setMensaje('Aún no hay pasteles');
        }
    }

    
    useFocusEffect(useCallback(() => { cargar(); }, []));

    return (
        <View style={styles.contenedor}>
            <FlatList
                data={pasteles}
                keyExtractor={(item) => String(item.id)}
                ListEmptyComponent={<Text>{mensaje}</Text>}
                renderItem={({ item }) => (
                    <View style={styles.tarjeta}>
                        {item.imagen_url ? <Image source={{ uri: item.imagen_url }} style={styles.imagen} /> : null}
                        <Text style={styles.nombre}>{item.nombre}</Text>
                        <Text>{item.descripcion}</Text>
                        <Text style={styles.precio}>${item.precio}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 15,
        backgroundColor: '#fff0f5'
    },
    tarjeta: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 15,
        marginBottom: 12
    },
    imagen: {
        width: '100%',
        height: 180,
        borderRadius: 8,
        marginBottom: 10
    },
    nombre: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#b0476b'
    },
    precio: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 5
    },
});