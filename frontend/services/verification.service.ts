import { api } from '@/lib/axios';

//send OTP
export const sendOtp = async (
    data: {
        phoneNumber: string;
    }
) => {
    const response = await api.post(
        `/verification/send-otp`,
        data,
    );

    return response.data;
}

// verify OTP
export const verifyOtp = async(
    data: {
        phoneNumber: string;
        code: string;
    }
) => {
    const response = await api.post(
        `/verification/verify-otp`,
        data
    )

    return response.data
}