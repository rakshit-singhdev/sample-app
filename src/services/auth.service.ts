import { USER_GENDER, USER_ROLE } from '@/types/user';
import { API_BASE_URL } from '../constants/api';

export async function login(
    email: string,
    password: string
) {
    const response = await fetch(
        `${API_BASE_URL}/auth/login`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                usernameOrEmail: email,
                password,
            }),
        }
    );
    console.log(response)
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Login failed');
    }

    return data;
}

export async function register(
    full_name: string,
    phone: string,
    gender: USER_GENDER,
    dob: string,
    avatar: string,
    address_line1: string,
    address_line2: string,
    address_city: string,
    address_state: string,
    address_pin_code: string,
    address_country: string,
    email: string,
    username: string,
    password: string,
    role: USER_ROLE,
) {
    const response = await fetch(
        `${API_BASE_URL}/auth/register`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                "profile": {
                    full_name,
                    phone,
                    gender,
                    dob,
                    avatar,
                    "address": {
                        "line1": address_line1,
                        "line2": address_line2,
                        "city": address_city,
                        "state": address_state,
                        "pin_code": address_pin_code,
                        "country": address_country
                    }
                },
                "emailDetail": {
                    email
                },
                username,
                password,
                role
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Login failed');
    }

    return data;
}