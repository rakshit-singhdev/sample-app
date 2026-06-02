import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';
import { ThemeProvider as CustomThemeProvider } from '@/contexts/ThemeContext';

export default function RootLayout() {
    const colorScheme = useColorScheme();
    return (
        <CustomThemeProvider>
            <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
                <Stack screenOptions={{ headerShown: false }} />
            </ThemeProvider>
        </CustomThemeProvider>
    );
}