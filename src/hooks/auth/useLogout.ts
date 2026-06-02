import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/api/auth.api';
import { useAuthStore } from '@/store/auth.store';

export const useLogout = () => {
    const clearAuth = useAuthStore((s) => s.clearAuth);
    const refreshToken = useAuthStore((s) => s.refreshToken);

    return useMutation({
        mutationFn: () =>
            authApi.logout({ refreshToken }),

        onSuccess: () => {
            clearAuth();
        },
    });
};