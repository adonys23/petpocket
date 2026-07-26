import React from 'react';
import { render } from '@testing-library/react-native';
import LoginScreen from '../src/screens/LoginScreen';

describe('LoginScreen Test', () => {
    test('Renderiza los campos correctamente', () => {
        const { getByPlaceholderText } = render(<LoginScreen />);
        expect(getByPlaceholderText('Correo')).toBeTruthy();
        expect(getByPlaceholderText('Contraseña')).toBeTruthy();
    });
});