import mongoose from "mongoose";
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, "Email is Required"],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email."]
    },
    password: {
        type: String,
        required: [true, "Password is Required"],
        minlength: [6, "Password must be at least 6 characters."],
    }
}, { timestamps: true });


// Hash password before saving.
userSchema.pre("save", async function (){
    // skip if password isnt modified.
    if(!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10); // Hash password using bcrypt with 10 salt rounds.
});


const User = mongoose.model("User", userSchema);
export default User;