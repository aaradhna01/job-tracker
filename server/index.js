import express from 'express';
import cors from 'cors';
import { db } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
app.use(cors(), express.json());

app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);
app.use(errorHandler);

await db.sync();
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API on http://localhost:${port}`));