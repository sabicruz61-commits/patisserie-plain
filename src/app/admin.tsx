import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { supabase } from '../lib/supabase';

export default function Admin() {

    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [precio, setPrecio] = useState('');
    const [imagen, setImagen] = useState('');
    const [mensaje, setMensaje] = useState('');


    async function guardar() {
        if (nombre === '' || !(Number(precio) > 0)) {
            setMensaje('Escribe el nombre y un precio válido');
            return;
        }


        const { error } = await supabase.from('productos').insert({
            nombre: nombre,
            descripcion: descripcion,
            precio: Number(precio),
            imagen_url: imagen,
        });

        if (error) {
            setMensaje('Error: ' + error.message);
        } else {
            setMensaje('Pastel guardado');
            setNombre('');
            setDescripcion('');
            setPrecio('');
            setImagen('');
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Agregar pastel</Text>
            <TextInput style={styles.input} placeholder="Nombre" value={nombre} onChangeText={setNombre} />
            <TextInput style={styles.input} placeholder="Descripción" value={descripcion} onChangeText={setDescripcion} />
            <TextInput style={styles.input} placeholder="Precio" value={precio} onChangeText={setPrecio} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Enlace de la imagen" value={imagen} onChangeText={setImagen} autoCapitalize="none" />
            <Button title="Guardar" color="#b0476b" onPress={guardar} />
            <Text style={styles.mensaje}>{mensaje}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff0f5'
    },
    titulo:
    {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#b0476b',
        marginBottom: 15
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#e0a8bb',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12
    },
    mensaje: {
        marginTop: 15,
        textAlign: 'center'
    },
});