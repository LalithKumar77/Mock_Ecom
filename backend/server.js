import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import connectDB from './db/db.js';
import morganLogger from './middlewares/morganLogger.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
const corsOptions= {
   origin : 'http://localhost:5173',
    credentials:true,
}
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morganLogger);

// custom logging middleware to log request body
app.use((req, res, next) => {
  console.log('Request Body:', req.body);
  next();
});

// Connect to Database

connectDB();


app.get('/', (req, res) => {
  res.send('ECom Server is running');
});

// Routes

import authRoute from './routes/authRoute.js';
app.use('/api/auth', authRoute);

import productRoute from './routes/productRoute.js';
app.use('/api/products', productRoute);

import cartRoute from './routes/cartRoute.js';
app.use('/api/cart', cartRoute);



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
