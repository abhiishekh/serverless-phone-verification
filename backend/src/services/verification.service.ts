import { twilioClient } from "../config/twilio";
import { env } from '../config/env';
import { AppError } from "../utils/app-error";
import { User } from "../models/user.model";
import { normalizePhoneNumber } from "../utils/phone";
import { OTP_EXPIRY_MINUTES } from "../constants/verification.constants";

export class VerificaitonService {
    static async sendOtp(
        userId: string,
        phoneNumber: string
    ) {
        await twilioClient.verify.v2
            .services(env.TWILIO_VERIFY_SERVICE_SID)
            .verifications.create({
                to: phoneNumber,
                channel: 'sms',
            })
        await User.findByIdAndUpdate(userId, {
            phoneNumber,
            isPhoneVerified: false,
            otpSentAt: new Date(),
        })

        return {
            message: `OTP sent successfully`,
        };
    }

    static async verifyOtp(
        userId: string,
        phoneNumber: string,
        code: string
    ) {
        const checkUser = await User.findById(userId);
        if (!checkUser) {
            throw new AppError(`User not fond`, 404)
        }

        if (!checkUser?.otpSentAt) {
            throw new AppError(
                `otp was not requested`,
                400
            )
        }

        const currentTime = new Date().getTime();

        const otpSentTime =
            new Date(checkUser.otpSentAt).getTime();

        const differenceInMinutes =
            (currentTime - otpSentTime) /
            (1000 * 60);

        if (differenceInMinutes > OTP_EXPIRY_MINUTES) {
            throw new AppError(
                'OTP expired. Please resend OTP.',
                400
            );
        }

        const verificationCheck =
            await twilioClient.verify.v2
                .services(env.TWILIO_VERIFY_SERVICE_SID)
                .verificationChecks.create({
                    to: normalizePhoneNumber(phoneNumber),
                    code,
                });

        if (verificationCheck.status !== 'approved') {
            throw new AppError(
                'Invalid or Expired OTP',
                400
            )
        }

        const user = await User.findByIdAndUpdate(
            userId,
            {
                phoneNumber,
                isPhoneVerified: true,
                phoneVerifiedAt: new Date(),
            },
            {
                new: true,
            }
        );

        return {
            message: `Phone verified successfully`,
            user,
        }
    }
}