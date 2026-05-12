import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

import {
  loginSchema,
  registerSchema,
} from '../validations/auth.validation';
import { validate } from '../middlewares/validation.middleware';
import { asyncHandler } from '../utils/async-handler';

const router = Router();

router.post(
  '/register',
  validate(registerSchema),
  asyncHandler(AuthController.register)
);

router.post(
  '/login',
  validate(loginSchema),
  asyncHandler(AuthController.login)
);

export default router;