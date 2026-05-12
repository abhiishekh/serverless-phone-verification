import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';

export class AuthController {
    static async register(req: Request, res: Response) {
        try {
            const result = await AuthService.register(req.body);

            return res.status(201).json({
                success: true,
                message: 'User registered successfully',
                data: result,
            });
        } catch (error: any) {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }

    static async login(req: Request, res: Response) {
        const result = await AuthService.login(req.body);
        const payload = {
            _id: result.user._id,
            name: result.user.name,
            email: result.user.email,
            isPhoneVerified: result.user.isPhoneVerified,
            createdAt: result.user.createdAt,
            updatedAt: result.user.updatedAt,
            token: result.token
        };
        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: payload
        });
    }
}