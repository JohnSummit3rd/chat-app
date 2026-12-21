import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { prisma } from "../lib/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", async (req, res) => {
    const { fullName, username, email, password } = req.body;    

    if (!fullName || !username || !email || !password) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const cleanFullName = fullName.trim();
    const cleanUsername = username.trim().toLowerCase();
    const cleanEmail = email.trim().toLowerCase();

    const usernameRegex = /^[a-zA-Z0-9_]+$/;

    if (cleanFullName.length < 3) {
        return res.status(400).json({
            message: "Full name must be at least 3 characters long"
        });
    }

    if (cleanFullName.length === 0 ) 
        return res.status(400).json({
            message: "Please enter a valid full name"
        });

    if (cleanFullName.length > 32) {
        return res.status(400).json({
            message: "Full name must be less than 32 characters long"
        });
    }

    if (cleanUsername.length < 2) {
        return res.status(400).json({
            message: "Username must be at least 2 characters long"
        });
    }

    if (cleanUsername.length === 0) {
        return res.status(400).json({
            message: "Please enter a valid username"
        });
    }
    
    if (cleanUsername.length > 32) {
        return res.status(400).json({
            message: "Username must be less than 32 characters long"
        });
    }

    if (!usernameRegex.test(cleanUsername)) {
        return res.status(400).json({
            message: "Username can only contain letters, numbers, and underscores"
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return res.status(400).json({
            message: "Please enter a valid email address"
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: "Password must be at least 8 characters long"
        });
    }

    const passwordBytes = new TextEncoder().encode(password).length;

    if (passwordBytes > 72) {
        return res.status(400).json({
            message: "Password must not exceed 72 bytes"
        });
    }

    try {
        const existingUser = await prisma.user.findUnique({
            where: {
                username: cleanUsername
            }
        });

        const existingEmail = await prisma.user.findUnique({
            where: {
                email: cleanEmail
            }
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Username already exists"
            });
        }

        if (existingEmail) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await prisma.user.create({
            data: {
                fullName: cleanFullName,
                username: cleanUsername,
                email: cleanEmail,
                passwordHash: hashedPassword,
            }
        });

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user.id,
                fullName: user.fullName,
                username: user.username,
                email: user.email,
            }
        });
    } catch (error) {
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
        ) {
            return res.status(409).json({
                message: "Email or username already in use"
            });
        }
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "An error occurred while registering the user"
        });
    }

});

router.post("/login", async (req, res) => {
    const { identifier, password} = req.body;

    if (typeof identifier !== "string" || typeof password !== "string" || !identifier.trim() || !password) {
        return res.status(400).json({
            message: "Username/email and password are required"
        });
    }

    const cleanIdentifier = identifier.trim().toLowerCase();

    try {
        const user = await prisma.user.findFirst({
            where: {
                OR: [
                    { username: cleanIdentifier },
                    { email: cleanIdentifier }
                ]
            },
            select: {
                id: true, 
                fullName: true, 
                username: true, 
                email: true, 
                passwordHash: true
            }
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid username/email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid username/email or password"
            });
        }

        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET!,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                fullName: user.fullName,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "An error occurred while logging in"
        });
    }
})

router.get("/me", authMiddleware, async (req, res) => {
    try {
        if (!req.userId) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        const user = await prisma.user.findUnique({
            where: {
                id: req.userId
            },
            select: {
                id: true, 
                fullName: true, 
                username: true, 
                email: true, 
            }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            user
        });
    } catch (error) {
        console.error("Error retrieving user:", error);
        return res.status(500).json({
            message: "Failed to retrieve user"
        });
    }
});

export default router;