import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  phoneNumber?: string;
  isPhoneVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
  phoneVerifiedAt?: Date;
  otpSentAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    phoneNumber: {
      type: String,
    },

    isPhoneVerified: {
      type: Boolean,
      default: false,
    },
    phoneVerifiedAt: {
        type: Date,
    },
    otpSentAt: {
        type: Date,
    }
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model<IUser>('User', userSchema);