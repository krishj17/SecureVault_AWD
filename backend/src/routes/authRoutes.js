import express from 'express';
import { loginUser, registerUser, getCurrentUser, logoutUser } from '../controllers/authController.js';
import { validateLogin, ValidateRegister } from '../middleware/validateAuth.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const authRouter = express.Router();

authRouter.get('/me', protectRoute, getCurrentUser);
authRouter.post('/register', ValidateRegister, registerUser);
authRouter.post('/login', validateLogin, loginUser);
authRouter.post('/logout', logoutUser);

export default authRouter;