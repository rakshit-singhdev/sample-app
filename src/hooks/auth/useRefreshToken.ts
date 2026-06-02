import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/api/auth.api';
import { useAuthStore } from '@/store/auth.store';

export const useRefreshToken = () => {
    const setAccessToken = useAuthStore((s) => s.setAccessToken);
    const refreshToken = useAuthStore((s) => s.refreshToken);

    return useMutation({
        mutationFn: () =>
            authApi.refreshToken({ refreshToken }),

        onSuccess: (data) => {
            setAccessToken(data.data.accessToken);
        },
    });
};