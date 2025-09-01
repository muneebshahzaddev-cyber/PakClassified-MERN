import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.model.js";
import sendVerificationCode from "../common/sendEmail.js";

// Create User
export const createUser = async (req, res) => {
    try {
        console.log("BODY:", req.body);
        console.log("FILE:", req.file);

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Request body is empty. Check FormData keys.",
            });
        }

        const { Email, Password, ...rest } = req.body;
        const hashedPassword = await bcrypt.hash(Password, 10);
        const code = crypto.randomBytes(3).toString("hex");

        let imagePath = req.file ? req.file.path.replace(/\\/g, "/") : null;

        if (imagePath) {
            imagePath = `${req.protocol}://${req.get("host")}/${imagePath}`;
        }

        const newUser = new User({
            Email,
            ...rest,
            Password: hashedPassword,
            isVerified: false,
            verificationCode: code,
            User_img: imagePath, // ✅ Ab DB me full URL save hoga
        });

        await newUser.save();
        await sendVerificationCode(Email, code);

        const token = jwt.sign(
            { Email: newUser.Email, userId: newUser._id },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "2d" }
        );

        res.cookie("token", token, { httpOnly: true });
        res
            .status(200)
            .json({ message: "User created successfully", user: newUser });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};



// Verify Email Code
export const verifyCode = async (req, res) => {
    try {
        const { Email, code } = req.body;
        const user = await User.findOne({ Email });

        if (!user) return res.status(400).json({ message: "User not found" });
        if (user.isVerified) return res.status(400).json({ message: "User already verified" });
        if (user.verificationCode !== code) {
            return res.status(400).json({ message: "Invalid code, please try again" });
        }

        user.isVerified = true;
        user.verificationCode = undefined;
        await user.save();

        res.status(200).json({ message: "User verified successfully" });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

// Get All Users
export const getUser = async (req, res) => {
    try {
        const users = await User.find();
        if (!users || users.length === 0) {
            return res.status(404).json({ error: "No users found" });
        }
        res.status(200).json(users);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

// Get User by ID
export const getUserbyid = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findById(id);
        if (!user) return res.status(404).json({ error: "User not found" });

        res.status(200).json(user);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

// Update User
export const updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        const { Name, Email, ContactNumber, User_img, DOB } = req.body;

        const user = await User.findByIdAndUpdate(
            id,
            { Name, Email, ContactNumber, User_img, DOB },
            { new: true, upsert: false }
        );

        if (!user) return res.status(404).json({ error: "User not found" });

        res.status(200).json(user);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

// Delete User
export const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findByIdAndDelete(id);

        if (!user) return res.status(404).json({ error: "User not found" });

        res.status(200).json({ message: "User deleted successfully", user });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

// Login
export const login = async (req, res) => {
    try {
        const currentUser = await User.findOne({ Email: req.body.Email });

        if (!currentUser) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Uncomment if you want to restrict login before verification
        // if (!currentUser.isVerified) {
        //   return res.status(400).json({ message: "Please verify your account before login" });
        // }

        const isMatch = await bcrypt.compare(req.body.Password, currentUser.Password);

        if (isMatch) {
            let token = jwt.sign(
                { Email: req.body.Email, Userid: currentUser._id },
                process.env.JWT_SECRET_KEY,
                { expiresIn: "2d" }
            );

            res.cookie("token", token, { httpOnly: true });
            res.status(200).json({ message: "Login successful", User: currentUser });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};
