import { z } from 'zod';

export const sendOtpSchema = z.object({
    phoneNumber: z.string().min(10),
});

export const verifyOtpSchema = z.object({
    phoneNumber: z.string().min(10),
    code: z.string().length(6)
})