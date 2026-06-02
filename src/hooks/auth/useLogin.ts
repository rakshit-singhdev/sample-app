import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/api/auth.api';
import { useAuthStore } from '@/store/auth.store';

export const useLogin = () => {
    const setTokens = useAuthStore((s) => s.setTokens);

    return useMutation({
        mutationFn: authApi.login,

        onSuccess: (data) => {
            setTokens(data.data.accessToken, data.data.refreshToken);
        },
    });
};