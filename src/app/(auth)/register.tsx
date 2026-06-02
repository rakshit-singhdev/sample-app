import { USER_GENDER, USER_ROLE } from '@/types/user';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Toast from 'react-native-toast-message';
import { z } from 'zod';
import { register as registerUser } from '@/services/auth.service';

// Zod validation schema
const registerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    phone: z.string().regex(/^\d{10}$/, 'Phone must be exactly 10 digits'),
    email: z.email('Invalid email address'),
    username: z.string().min(3, 'Username must be at least 3 characters'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    dob: z.string().regex(/^\d{2}-\d{2}-\d{4}$/, 'DOB must be in DD-MM-YYYY format'),
    gender: z.enum([USER_GENDER.male, USER_GENDER.female, USER_GENDER.other]),
    role: z.enum([USER_ROLE.host, USER_ROLE.player]),
    avatar: z.string().optional(),
    addressLine1: z.string().min(3, 'Address line 1 must be at least 3 characters'),
    addressLine2: z.string().optional(),
    addressCity: z.string().min(2, 'City must be at least 2 characters'),
    addressState: z.string().min(2, 'State must be at least 2 characters'),
    addressPinCode: z.string().regex(/^\d{5,6}$/, 'Pin code must be 5-6 digits'),
    addressCountry: z.string().min(2, 'Country must be at least 2 characters'),
});

const RegisterScreen = () => {
    const [name, setName] = useState<string>('');
    const [phone, setPhone] = useState<string>('');
    const [gender, setGender] = useState<USER_GENDER>(USER_GENDER.male);
    const [dob, setDob] = useState<string>('');
    const [avatar, setAvatar] = useState<string>('');

    const [addressLine1, setAddressLine1] = useState<string>('');
    const [addressLine2, setAddressLine2] = useState<string>('');
    const [addressCity, setAddressCity] = useState<string>('');
    const [addressState, setAddressState] = useState<string>('');
    const [addressPinCode, setAddressPinCode] = useState<string>('');
    const [addressCountry, setAddressCountry] = useState<string>('');

    const [email, setEmail] = useState<string>('');
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [role, setRole] = useState<USER_ROLE>(USER_ROLE.host);
    const [loading, setLoading] = useState<boolean>(false);

    const handleRegister = async () => {
        try {
            setLoading(true);

            // Validate form data using Zod
            const validationResult = registerSchema.safeParse({
                name,
                phone,
                email,
                username,
                password,
                dob,
                gender,
                role,
                avatar: avatar || undefined,
                addressLine1,
                addressLine2: addressLine2 || undefined,
                addressCity,
                addressState,
                addressPinCode,
                addressCountry,
            });

            if (!validationResult.success) {
                // Extract first error message
                const errorMessages = validationResult.error.issues.map(err => `${err.path.join('.')}: ${err.message}`)
                    .join('\n');

                Toast.show({
                    type: 'error',
                    text1: 'Validation Error',
                    text2: errorMessages,
                });
                setLoading(false);
                return;
            }

            const response = await registerUser(
                name,
                phone,
                gender,
                dob,
                avatar || '',
                addressLine1,
                addressLine2,
                addressCity,
                addressState,
                addressPinCode,
                addressCountry,
                email,
                username,
                password,
                role,
            );

            Toast.show({
                type: 'success',
                text1: 'Success',
                text2: 'Registration Successful',
            });

            router.push('/(auth)/login');
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Registration Failed',
                text2: error.message || 'An error occurred during registration',
            });
        } finally {
            setLoading(false);
        }
    }
    return (
        <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >
            <Text style={styles.title}>Register</Text>
            <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
            />

            <TextInput
                style={styles.input}
                placeholder="Phone"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={(text) => setPhone(text.replace(/[^0-9]/g, ''))}
                maxLength={10}
            />

            <TextInput
                style={styles.input}
                placeholder="Email"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                style={styles.input}
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
            />

            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <TextInput
                style={styles.input}
                placeholder="DOB (DD-MM-YYYY)"
                value={dob}
                onChangeText={setDob}
            />

            <TextInput
                style={styles.input}
                placeholder="Avatar URL"
                value={avatar}
                onChangeText={setAvatar}
            />

            <TextInput
                style={styles.input}
                placeholder="Address Line 1"
                value={addressLine1}
                onChangeText={setAddressLine1}
            />

            <TextInput
                style={styles.input}
                placeholder="Address Line 2"
                value={addressLine2}
                onChangeText={setAddressLine2}
            />

            <TextInput
                style={styles.input}
                placeholder="City"
                value={addressCity}
                onChangeText={setAddressCity}
            />

            <TextInput
                style={styles.input}
                placeholder="State"
                value={addressState}
                onChangeText={setAddressState}
            />

            <TextInput
                style={styles.input}
                placeholder="Pin Code"
                keyboardType="number-pad"
                value={addressPinCode}
                onChangeText={(text) =>
                    setAddressPinCode(text.replace(/[^0-9]/g, ''))
                }
            />

            <TextInput
                style={styles.input}
                placeholder="Country"
                value={addressCountry}
                onChangeText={setAddressCountry}
            />

            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={gender}
                    onValueChange={(value) => setGender(value)}
                >
                    <Picker.Item label="Male" value={USER_GENDER.male} />
                    <Picker.Item label="Female" value={USER_GENDER.female} />
                    <Picker.Item label="Other" value={USER_GENDER.other} />
                </Picker>
            </View>

            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={role}
                    onValueChange={(value) => setRole(value)}
                >
                    <Picker.Item label="Host" value={USER_ROLE.host} />
                    <Picker.Item label="Player" value={USER_ROLE.player} />
                </Picker>
            </View>
            <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleRegister}
                disabled={loading}
            >
                <Text style={styles.buttonText}>{loading ? 'Registering...' : 'Register'}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                <Text style={styles.link}>Already Registered? Login Here</Text>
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
