import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';
import Toast from 'react-native-toast-message';

const queryClient = new QueryClient();

export default function RootLayout() {
    const colorScheme = useColorScheme();
    return (
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <QueryClientProvider client={queryClient}>
                <Stack screenOptions={{ headerShown: false }} />
                <Toast />
            </QueryClientProvider>
        </ThemeProvider>
    );
}