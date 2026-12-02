const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const register_user = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email, and password are required" });
        }

        const existing_user = await User.findOne({email});
        if(existing_user) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashed_password = await bcrypt.hash(password, 12);
        const new_user = await User.create({
            name,
            email,
            password: hashed_password
        });
        res.status(201).json({ message: "User registered successfully",
            user: {
                id: new_user._id,
                name: new_user.name,
                email: new_user.email,
                role: new_user.role
            }
        });
    } catch (error) {
        console.error("Registration error:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

const login_user = async (req, res) => {
    try {
        const { email, password } = req.body || {};
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }


        const existing_user = await User.findOne({ email });
        if (!existing_user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const is_password_valid = await bcrypt.compare(password, existing_user.password);
        if (!is_password_valid) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: existing_user._id, 
                role: existing_user.role },
            process.env.JWT_SECRET,
            {
                 expiresIn: "1h"
                 }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 1000 // 1 hour
        });

        res.status(200).json({ message: "Login successful", 
            user: {
                id: existing_user._id,
                name: existing_user.name,
                email: existing_user.email,
                role: existing_user.role
            }
        });
    } catch (error) {
        console.error("Login error:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = { register_user, login_user };