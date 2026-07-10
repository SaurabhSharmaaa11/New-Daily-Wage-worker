    const express = require("express");
    const router = express.Router();

    const bcrypt = require("bcryptjs");
    const jwt = require("jsonwebtoken");

    const User = require("../models/user");


    // ===========================
    // REGISTER USER
    // ===========================

    router.post("/register", async (req, res) => {

        try {

            const { name, email, password, role } = req.body;

            console.log("REGISTER - Raw req.body:", req.body);

            // Check if user already exists
            const existingUser = await User.findOne({ email });

            if (existingUser) {
                return res.status(400).json({
                    message: "User already exists"
                });
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            // Create new user
            const user = new User({
                name,
                email,
                password: hashedPassword,
                role
            });

            await user.save();

            res.status(201).json({
                message: "User Registered Successfully"
            });

        }
        catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    });


    // ===========================
    // LOGIN USER
    // ===========================

    router.post("/login", async (req, res) => {

        try {

            const { email, password } = req.body;

            // Check email
            const user = await User.findOne({ email });

    // ===== DEBUG START =====
    console.log("User Found:", user);
    console.log("Email Entered:", email);
    console.log("Password Entered:", password);
    // ===== DEBUG END =====

    if (!user) {
        return res.status(400).json({
            message: "User not found"
        });
    }

    // ===== DEBUG START =====
    console.log("Stored Password:", user.password);
    // ===== DEBUG END =====

    const isMatch = await bcrypt.compare(password, user.password);

    // ===== DEBUG START =====
    console.log("Password Match:", isMatch);
    // ===== DEBUG END =====

    if (!isMatch) {
        return res.status(400).json({
            message: "Invalid password"
        });
    }

            // Generate JWT
            const token = jwt.sign(

                {
                    id: user._id,
                    role: user.role
                },

                process.env.JWT_SECRET,

                {
                    expiresIn: "1d"
                }

            );

            res.status(200).json({

                message: "Login Successful",

                token,

                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }

            });

        }
        catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    });

    module.exports = router;   