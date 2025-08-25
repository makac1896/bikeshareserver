import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDB from './config/db';
import { errorHandler } from './middleware/errorMiddleware';

// Import routes
import packageRoutes from './routes/packageRoutes';
import userRoutes from './routes/userRoutes';
import driverRoutes from './routes/driverRoutes';

// Define Error interface
interface AppError extends Error {
  statusCode?: number;
}

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/packages', packageRoutes);
app.use('/api/users', userRoutes);
app.use('/api/drivers', driverRoutes);

// Basic route
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Welcome to the Bike-Share API' });
});

// Error handler middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
