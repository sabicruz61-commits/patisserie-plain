import { useCallback, useState } from 'react';
import { ScrollView, Text, TextInput, Button, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { supabase } from '../lib/supabase';

export default function Pedido() {
    const [pasteles, setPasteles] = useState<any[]>([]);
    const [elegido, setElegido] = useState<number | null>(null); // id del pastel elegido
    const [cliente, setCliente] = useState('');
    const [telefono, setTelefono] = useState('');
    const [fecha, setFecha] = useState('');
    const [mensaje, setMensaje] = useState('');


    async function cargar() {
        const { data, error } = await supabase.from('productos').select('*');
        if (error) setMensaje('Error: ' + error.message);
        else setPasteles(data);
    }

    useFocusEffect(useCallback(() => { cargar(); }, []));


    async function enviar() {
        if (elegido === null || cliente === '' || telefono === '' || fecha === '') {
            setMensaje('Elige un pastel y llena todos los datos');
            return;
        }

        const { error } = await supabase.from('pedidos').insert({
            producto_id: elegido,
            cliente: cliente,
            telefono: telefono,
            fecha_entrega: fecha,
        });

        if (error) {
            setMensaje('Error: ' + error.message);
        } else {
            setMensaje('Pedido enviado');
            setElegido(null);
            setCliente('');
            setTelefono('');
            setFecha('');
        }
    }

    return (
        <ScrollView style={styles.contenedor}>
            <Text style={styles.titulo}>Elige tu pastel</Text>
            {pasteles.map((p) => (
                <Pressable key={p.id} style={[styles.opcion, elegido === p.id && styles.activa]} onPress={() => setElegido(p.id)}>
                    <Text>{elegido === p.id ? '✅ ' : ''}{p.nombre} - ${p.precio}</Text>
                </Pressable>
            ))}
            <TextInput style={styles.input} placeholder="Tu nombre" value={cliente} onChangeText={setCliente} />
            <TextInput style={styles.input} placeholder="Teléfono" value={telefono} onChangeText={setTelefono} keyboardType="phone-pad" />
            <TextInput style={styles.input} placeholder="Fecha de entrega (2026-12-15)" value={fecha} onChangeText={setFecha} />
            <Button title="Enviar pedido" color="#b0476b" onPress={enviar} />
            <Text style={styles.mensaje}>{mensaje}</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        backgroundColor: '#CDE8E1'
    },
    titulo: {
        fontSize: 28,
        fontFamily: 'serif',
        color: '#222',
        textAlign: 'center',
        marginBottom: 20
    },
    opcion: {
        backgroundColor: 'white',
        borderWidth: 2,
        borderColor: 'white',
        borderRadius: 18,
        padding: 16,
        marginBottom: 10
    },
    activa: {
        borderColor: '#B8806C',
        backgroundColor: '#FBEDE7'
    },
    input: {
        backgroundColor: 'white',
        borderRadius: 25, paddingVertical: 14, paddingHorizontal: 20, marginBottom: 12
    },
    mensaje: {
        marginTop: 15,
        marginBottom: 40,
        textAlign: 'center',
        color: '#8a5646',
        fontWeight: 'bold'
    },
});