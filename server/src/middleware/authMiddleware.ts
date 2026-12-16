import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

export const authMiddleware = (
    req: Request,
    res: Response, 
    next: NextFunction
) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({
            message: "Authorization token is required"
        });
    }

    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Invalid authorization format"
        });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Token is missing"
        });
    }

    try {
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error("JWT_SECRET is not configured");
        }
        const payload = jwt.verify(token, secret);

        if (typeof payload === "string" || !("userId" in payload)) {
            return res.status(401).json({
                message: "Invalid token payload"
            });
        }

        req.userId = payload.userId;

        next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({
                message: "Token expired"
            });
        } else if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({
                message: "Invalid token"
            });
        }

        console.error("Authentication error:", error);

        return res.status(500).json({
            message: "Authentication error"
        });
    }
}
