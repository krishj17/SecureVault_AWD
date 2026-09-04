import 'dotenv/config'
import express from 'express';
import connectDB from './config/db.js';
import authRouter from './routes/authRoutes.js';

const app = express();

// Connect the database.
connectDB();

// Middleware's
app.use(express.json());

// API Routes
app.use('/api/auth', authRouter);


const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`Server running: http://localhost:${PORT}`);
});