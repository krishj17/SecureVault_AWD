import 'dotenv/config'
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectDB from './config/db.js';
import authRouter from './routes/authRoutes.js';
import vaultRouter from './routes/vaultRoutes.js';
import { protectRoute } from './middleware/authMiddleware.js';
import vaultItemRouter from './routes/vaultItemRoutes.js';
import { startVaultCron } from "./jobs/vaultCron.js";
import { accessReleasedVault } from './controllers/vaultController.js';

const app = express();

// Cors middleware
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true, // Allow cookies
    })
);

// Connect the database.
connectDB();

// Middleware's
app.use(express.json());
app.use(cookieParser());

// Start corn jobs
startVaultCron();

// API Routes
app.use('/api/auth', authRouter);
app.get("/access/:id", accessReleasedVault);

// Protected routes
app.use(protectRoute); // All routes below this line, are automatically protected.
app.use('/api/vault', vaultRouter);
app.use('/api/vault/:id/item', vaultItemRouter)


const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`Server running: http://localhost:${PORT}`);
});