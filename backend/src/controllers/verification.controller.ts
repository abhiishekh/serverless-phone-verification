import { Request, Response } from "express";
import { VerificaitonService } from "../services/verification.service";
import { AppError } from "../utils/app-error";

export class VerificationController {
    static async sendOtp(
        req: Request,
        res: Response
    ) {
        const result =
            await VerificaitonService.sendOtp(
                req.user!._id.toString(),
                req.body.phoneNumber
            );

        return res.status(200).json({
            success: true,
            data: result,
        })
    }

    static async verifyOtp(
        req: Request,
        res: Response
    ) {

        const result =
            await VerificaitonService.verifyOtp(
                req.user!._id.toString(),
                req.body.phoneNumber,
                req.body.code
            )

        return res.status(200).json({
            success: true,
            data: result,
        })
    }
}