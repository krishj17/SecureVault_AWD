import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.user).select("-password");
        if (!user) {
            return res.status(404).json({message: "User not found."});
        }
        res.status(200).json({user});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server error."});
    }
};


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

        // Set cookie with jwt.
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 24 * 60 * 60 * 1000
        });
        
        res.status(201).json({message: "User registered successfully!"});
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

        // Set cookie with jwt.
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 24 * 60 * 60 * 1000
        });
        
        res.status(200).json({message: "Login successful!"});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server error during login."});
    };
};


export const logoutUser = (req, res) => {
    res.clearCookie("token");
    res.status(200).json({message: "Logout successful!"});
};