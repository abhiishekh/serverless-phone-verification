import { api } from '@/lib/axios';

// register User
export const registerUser = async(
    data: {
        name: string;
        email: string;
        password: string;
        phoneNumber: string;
    }
) => {
    const response = await api.post(
        `/auth/register`,
        data
    );

    return response.data;
}

// login User
export const loginUser = async(
    data: {
        email: string;
        password: string;
    }
) => {
    const response = await api.post(
        `/auth/login`,
        data
    );
    return response.data;
}