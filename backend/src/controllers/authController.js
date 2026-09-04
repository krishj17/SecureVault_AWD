import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;


export const registerUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user with the email exist.
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.status(400).json({message: "Email not available."});
        };

        // Create the user.
        const newUser = new User({email: email, password: password});
        await newUser.save();

        // Generate jwt token (1 day).
        const token = jwt.sign({userId: newUser._id}, JWT_SECRET, {expiresIn: '1d'});

        res.status(201).json({message: "User registered successfully!", token: token});
    } catch (error) {
        console.log(error);

        // Handle mongoose validation error.
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: Object.values(error.errors).map(err => err.message).join(", ")
            });
        }

        // Handle MongoDB duplicate key error.
        if (error.code === 11000) {
            return res.status(400).json({message: "Email not available."});
        }

        res.status(500).json({message: "Server error during registeration."});
    };
};


export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email.
        const user = await User.findOne({email: email});
        if (!user) return res.status(400).json({message: "Invalid credentials."});

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({message: "Invalid credentials."});

        // Generate token
        const token = jwt.sign({userId:user._id}, JWT_SECRET, {expiresIn: "1d"});

        res.status(200).json({message: "Login successful!", token: token});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server error during login."});
    };
};