import bcrypt from 'bcryptjs';
import { User } from '../models/user.model';
import { generateToken } from '../utils/jwt';
import { AppError } from '../utils/app-error';

export class AuthService {
  static async register(data: {
    name: string;
    email: string;
    password: string;
    phoneNumber: string;
  }) {
    const existingUser = await User.findOne({
      email: data.email,
    });

    if (existingUser) {
        throw new AppError(
            `User already exists`,
            400
        )
    }

    const hashedPassword = await bcrypt.hash(
      data.password,
      10
    );

    const user = await User.create({
      ...data,
      password: hashedPassword,
    });

    const token = generateToken(user._id.toString());

    return {
      user,
      token,
    };
  }

  static async login(data: {
    email: string;
    password: string;
  }) {
    const user = await User.findOne({
      email: data.email,
    });

    if (!user) {
      throw new AppError(
        `Invalid credentials`,
        401
      );
    }

    const isPasswordValid = await bcrypt.compare(
      data.password,
      user.password
    );

    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    const token = generateToken(user._id.toString());

    return {
      user,
      token,
    };
  }
}