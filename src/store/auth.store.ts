import { create } from 'zustand';

type AuthState = {
    accessToken: string | null;
    refreshToken: string | null;

    setTokens: (access: string, refresh: string) => void;
    setAccessToken: (token: string | null) => void;
    clearAuth: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
    accessToken: null,
    refreshToken: null,

    setTokens: (access, refresh) =>
        set({ accessToken: access, refreshToken: refresh }),

    setAccessToken: (token) =>
        set({ accessToken: token }),

    clearAuth: () =>
        set({ accessToken: null, refreshToken: null }),
}));