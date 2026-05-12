import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.get("/profile", authMiddleware, async (req, res) => {
    return res.status(200).json({
        success: true,
        message: "User Profile",
        data: req.user
    })
})

export default router