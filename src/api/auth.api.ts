import { api } from './client';

export const authApi = {
    login: (body: any) =>
        api('/auth/login', {
            method: 'POST',
            body: JSON.stringify(body),
        }),

    register: (body: any) =>
        api('/auth/register', {
            method: 'POST',
            body: JSON.stringify(body),
        }),

    refreshToken: (body: any) =>
        api('/auth/refresh-token', {
            method: 'POST',
            body: JSON.stringify(body),
        }),

    logout: (body: any) =>
        api('/auth/logout', {
            method: 'POST',
            body: JSON.stringify(body),
        }),

    forgotPassword: (body: any) =>
        api('/auth/forgot-password', {
            method: 'POST',
            body: JSON.stringify(body),
        }),

    changePassword: (body: any) =>
        api('/auth/change-password', {
            method: 'POST',
            body: JSON.stringify(body),
        }),
};