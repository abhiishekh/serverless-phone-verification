import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import verificationRoutes from './verificaiton.routes'

const router = Router();

router.use('/auth', authRoutes);
router.use('/user', userRoutes)
router.use('/verification', verificationRoutes)

export default router;