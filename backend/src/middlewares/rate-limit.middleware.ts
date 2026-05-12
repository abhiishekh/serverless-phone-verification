import rateLimit from "express-rate-limit";

export const otpRateLimiter = rateLimit({
    windowMs: 60*1000,
    max:3,

    message: {
        success: false,
        message: `Too many otp requests. Please try again later`,
    },
});