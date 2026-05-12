
import { Router } from 'express'
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';
import { sendOtpSchema, verifyOtpSchema } from '../validations/verification.validation';
import { asyncHandler } from '../utils/async-handler';
import { VerificationController } from '../controllers/verification.controller';
import { otpRateLimiter } from '../middlewares/rate-limit.middleware';

const router = Router();

router.post(
    '/send-otp',
    authMiddleware,
    otpRateLimiter,
    validate(sendOtpSchema),
    asyncHandler(
        VerificationController.sendOtp
    )
)

router.post(
    '/verify-otp',
    authMiddleware,
    validate(verifyOtpSchema),
    asyncHandler(
        VerificationController.verifyOtp
    )
)

export default router;