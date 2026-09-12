import 'dotenv/config'
import express from 'express';
import connectDB from './config/db.js';
import authRouter from './routes/authRoutes.js';
import vaultRouter from './routes/vaultRoutes.js';
import { protectRoute } from './middleware/authMiddleware.js';
import vaultItemRouter from './routes/vaultItemRoutes.js';
import { startVaultWorker } from './utils/vaultWorker.js';

const app = express();

// Connect the database.
connectDB().then(() => {
    startVaultWorker(); // ✅ Start automation worker once DB is connected
});

// Middleware's
app.use(express.json());

// API Routes
app.use('/api/auth', authRouter);

// Protected routes
app.use(protectRoute); // All routes below this line, are automatically protected.
app.use('/api/vault', vaultRouter);
app.use('/api/vault/:id/item', vaultItemRouter)


const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`Server running: http://localhost:${PORT}`);
});