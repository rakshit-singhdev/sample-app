import { API_BASE_URL } from '@/constants/api.js';
import { useAuthStore } from '@/store/auth.store';

export const api = async (
    endpoint: string,
    options: RequestInit = {}
) => {
    const token = useAuthStore.getState().accessToken;

    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data?.message || 'API Error');
    }

    return data;
};