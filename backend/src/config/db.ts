import mongoose from 'mongoose';
import { env } from './env';

export const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      console.log('MongoDB already connected');
      return;
    }

    await mongoose.connect(
      env.MONGO_URI
    );

    console.log('MongoDB connected');
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};