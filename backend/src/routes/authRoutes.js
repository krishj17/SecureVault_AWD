import express from 'express';
import { loginUser, registerUser } from '../controllers/authController.js';
import { validateLogin, ValidateRegister } from '../middleware/validateAuth.js';

const authRouter = express.Router();

authRouter.post('/register', ValidateRegister, registerUser);
authRouter.post('/login', validateLogin, loginUser);

export default authRouter;