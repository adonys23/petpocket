import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';

export const authenticateWithDataWallet = async (credentials) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (credentials.email && credentials.password.length >= 8) {
                resolve({ status: 'SUCCESS', user: { email: credentials.email, datawallet_id: 'dw_123' } });
            } else {
                reject(new Error('Credenciales inválidas'));
            }
        }, 1000);
    });
};

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        if (!email || password.length < 8) {
            Alert.alert('Error', 'Ingresa un correo válido y contraseña de mínimo 8 caracteres');
            return;
        }
        try {
            const res = await authenticateWithDataWallet({ email, password });
            Alert.alert('Éxito', `Bienvenido: ${res.user.datawallet_id}`);
        } catch (e) {
            Alert.alert('Error', e.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>PetPocket</Text>
            <TextInput style={styles.input} placeholder="Correo" value={email} onChangeText={setEmail} />
            <TextInput style={styles.input} placeholder="Contraseña" secureTextEntry value={password} onChangeText={setPassword} />
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Ingresar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20 },
    title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
    input: { height: 45, borderWidth: 1, borderColor: '#ccc', borderRadius: 6, marginBottom: 15, paddingHorizontal: 10 },
    button: { height: 45, backgroundColor: '#0D6EFD', borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
    buttonText: { color: '#fff', fontWeight: 'bold' }
});