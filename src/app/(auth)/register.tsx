import { USER_GENDER, USER_ROLE } from '@/types/user';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Toast from 'react-native-toast-message';
import { z } from 'zod';
import { useRegister } from '@/hooks/auth/useRegister.js';

// Zod schema (unchanged)
const registerSchema = z.object({
    name: z.string().min(2),
    phone: z.string().regex(/^\d{10}$/),
    email: z.string().email(),
    username: z.string().min(3),
    password: z.string().min(6),
    dob: z.string().regex(/^\d{2}-\d{2}-\d{4}$/),
    gender: z.enum([USER_GENDER.male, USER_GENDER.female, USER_GENDER.other]),
    role: z.enum([USER_ROLE.host, USER_ROLE.player]),
    avatar: z.string().optional(),
    addressLine1: z.string().min(3),
    addressLine2: z.string().optional(),
    addressCity: z.string().min(2),
    addressState: z.string().min(2),
    addressPinCode: z.string().regex(/^\d{5,6}$/),
    addressCountry: z.string().min(2),
});

const RegisterScreen = () => {
    const registerMutation = useRegister();

    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        username: '',
        password: '',
        dob: '',
        avatar: '',
        addressLine1: '',
        addressLine2: '',
        addressCity: '',
        addressState: '',
        addressPinCode: '',
        addressCountry: '',
        gender: USER_GENDER.male,
        role: USER_ROLE.host,
    });

    const handleRegister = () => {
        const result = registerSchema.safeParse(form);

        if (!result.success) {
            const msg = result.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('\n');

            Toast.show({
                type: 'error',
                text1: 'Validation Error',
                text2: msg,
            });
            return;
        }

        registerMutation.mutate(result.data, {
            onSuccess: () => {
                Toast.show({
                    type: 'success',
                    text1: 'Success',
                    text2: 'Registration Successful',
                });

                router.push('/(auth)/login');
            },

            onError: (error: any) => {
                Toast.show({
                    type: 'error',
                    text1: 'Registration Failed',
                    text2: error.message || 'Something went wrong',
                });
            },
        });
    };

    const setField = (key: string, value: any) => {
        setForm(prev => ({ ...prev, [key]: value }));
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Register</Text>

            <TextInput placeholder="Full Name" value={form.name} onChangeText={t => setField('name', t)} style={styles.input} />
            <TextInput placeholder="Phone" value={form.phone} onChangeText={t => setField('phone', t.replace(/[^0-9]/g, ''))} style={styles.input} />
            <TextInput placeholder="Email" value={form.email} onChangeText={t => setField('email', t)} style={styles.input} />
            <TextInput placeholder="Username" value={form.username} onChangeText={t => setField('username', t)} style={styles.input} />
            <TextInput placeholder="Password" secureTextEntry value={form.password} onChangeText={t => setField('password', t)} style={styles.input} />
            <TextInput placeholder="DOB (DD-MM-YYYY)" value={form.dob} onChangeText={t => setField('dob', t)} style={styles.input} />

            <TextInput placeholder="Address Line 1" value={form.addressLine1} onChangeText={t => setField('addressLine1', t)} style={styles.input} />
            <TextInput placeholder="City" value={form.addressCity} onChangeText={t => setField('addressCity', t)} style={styles.input} />
            <TextInput placeholder="State" value={form.addressState} onChangeText={t => setField('addressState', t)} style={styles.input} />
            <TextInput placeholder="Pin Code" value={form.addressPinCode} onChangeText={t => setField('addressPinCode', t.replace(/[^0-9]/g, ''))} style={styles.input} />

            <View style={styles.pickerContainer}>
                <Picker selectedValue={form.gender} onValueChange={v => setField('gender', v)}>
                    <Picker.Item label="Male" value={USER_GENDER.male} />
                    <Picker.Item label="Female" value={USER_GENDER.female} />
                    <Picker.Item label="Other" value={USER_GENDER.other} />
                </Picker>
            </View>

            <View style={styles.pickerContainer}>
                <Picker selectedValue={form.role} onValueChange={v => setField('role', v)}>
                    <Picker.Item label="Host" value={USER_ROLE.host} />
                    <Picker.Item label="Player" value={USER_ROLE.player} />
                </Picker>
            </View>

            <TouchableOpacity
                onPress={handleRegister}
                disabled={registerMutation.isPending}
                style={[styles.button, registerMutation.isPending && styles.buttonDisabled]}
            >
                <Text style={styles.buttonText}>
                    {registerMutation.isPending ? 'Registering...' : 'Register'}
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default RegisterScreen;

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        fontSize: 16,
    },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    link: {
        color: '#007AFF',
        textAlign: 'center',
        marginTop: 15,
        fontSize: 14,
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        marginBottom: 15,
    },
})
