import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme, useThemeToggle } from '@/hooks/use-theme';
import { login } from '@/services/auth.service';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const theme = useTheme();
    const { toggleTheme } = useThemeToggle();

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            const result = await login(email, password);
            console.log('Login successful:', result);
            Alert.alert('Success', 'Login successful!');
            router.replace('/(protected)');
        } catch (error: any) {
            Alert.alert('Login Failed', error.message || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ThemedView style={styles.container}>
            <TouchableOpacity onPress={toggleTheme} style={styles.themeButton}>
                <ThemedText type="small" style={styles.themeButtonText}>🌓</ThemedText>
            </TouchableOpacity>
            <ThemedText type="title" style={styles.title}>Login</ThemedText>

            <TextInput
                style={[styles.input, { borderColor: theme.backgroundElement, color: theme.text }]}
                placeholder="Email"
                placeholderTextColor={theme.textSecondary}
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                editable={!loading}
            />

            <TextInput
                style={[styles.input, { borderColor: theme.backgroundElement, color: theme.text }]}
                placeholder="Password"
                placeholderTextColor={theme.textSecondary}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                editable={!loading}
            />

            <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleLogin}
                disabled={loading}
            >
                <ThemedText style={styles.buttonText}>{loading ? 'Logging in...' : 'Login'}</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                <ThemedText type="link" style={styles.link}>Don't have an account? Register</ThemedText>
            </TouchableOpacity>
        </ThemedView>
    );
};

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: Spacing.three,
        justifyContent: 'center',
    },
    themeButton: {
        position: 'absolute',
        top: Spacing.three,
        right: Spacing.three,
        padding: Spacing.one,
    },
    themeButtonText: {
        fontSize: 24,
    },
    title: {
        marginBottom: Spacing.three,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        padding: Spacing.two,
        marginBottom: Spacing.two,
        fontSize: 16,
    },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: Spacing.two,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: Spacing.two,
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
        textAlign: 'center',
        marginTop: Spacing.two,
    },
});