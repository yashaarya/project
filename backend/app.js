import express from 'express';
import { errorMiddleware } from './middlewares/error.js';
export const app = express();
import cookieParser from 'cookie-parser';

app.use(cookieParser()); //middleware to parse cookies
app.use(express.json()); //middleware to parse json data

//routes import
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';

//using routes
app.use('/api/v1', userRoutes); 
// Mounting user routes on /api/v1 path v1 - version 1 of our api
app.use('/api/v1', productRoutes); 
// Mounting product routes on /api/v1 path v1 - version 1 of our api


//middleware for handling errors
app.use(errorMiddleware);

export default app;