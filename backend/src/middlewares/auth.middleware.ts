import { NextFunction, Request, Response } from 'express';

import jwt from 'jsonwebtoken';

import { env } from '../config/env';

import { AppError } from '../utils/app-error';

import { User } from '../models/user.model';

export const authMiddleware = async (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const authHeader =
    req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    throw new AppError(
      'Unauthorized',
      401
    );
  }

  const token = authHeader.split(' ')[1];

  if(!token){
    throw new AppError(
        `Auth Token Required`,
        400
    )
  }
  const decoded = jwt.verify(
      token,
      env.JWT_SECRET
  ) as unknown as {
    userId: string;
  };

  const user = await User.findById(
    decoded.userId
  );

  if (!user) {
    throw new AppError(
      'User not found',
      404
    );
  }

  req.user = user;

  next();
};