import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import routes from './routes';

import { errorMiddleware } from './middlewares/error.middleware';
import { notFoundMiddleware } from './middlewares/not-found.middleware';
import { env } from './config/env';
import { connectDB } from './config/db';

connectDB()
const app = express();

app.use(express.json());
app.use(cors({
    origin: env.CLIENT_URL,
    credentials: true,
}));
app.use(helmet());
app.use(morgan('dev'));

app.get("/health", (_, res) => {
    res.json({
        success: true,
        message: 'Server running',
    })
})

app.use('/api/v1', routes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;