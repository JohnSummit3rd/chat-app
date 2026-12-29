import express from "express";

import { prisma } from "../lib/prisma.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/createRoom", authMiddleware, async (req, res) => {
    const { name, subject, isPrivate, focusTime, breakTime } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof subject !== "string" ||
        !subject.trim() ||
        typeof isPrivate !== "boolean" ||
        !Number.isInteger(focusTime) ||
        !Number.isInteger(breakTime)
    ) {
        return res.status(400).json({
            message: "Invalid room details"
        });
    }

    const cleanRoomName = name.trim();
    const cleanRoomSubject = subject.trim();

    if (focusTime < 5 || focusTime > 120) {
        return res.status(400).json({
            message: "Please make Focus Time between 5 and 120 minutes"
        });
    }

    if (breakTime < 5 || breakTime > 120) {
        return res.status(400).json({
            message: "Please make Break Time between 5 and 120 minutes"
        });
    }

    try {
        const room = await prisma.room.create({
            data: {
                name: cleanRoomName,
                subject: cleanRoomSubject,
                privacy: isPrivate ? "PRIVATE" : "PUBLIC",
                focusTime: focusTime, 
                breakTime: breakTime, 
                ownerId: req.userId!,
            }
        });

        return res.status(201).json({
            message: "Room successfully created",
            room: {
                id: room.id,
                name: room.name,
                subject: room.subject,
                privacy: room.privacy,
                focusTime: room.focusTime,
                breakTime: room.breakTime
            }
        })
    } catch (error) {
        console.error("Room creation error:", error);
        
        return res.status(500).json({
            message: "An error occurred while creating the room"
        })
    }
});

router.get("/getRooms", authMiddleware, async (req, res) => {
    try {
        const rooms = await prisma.room.findMany({
            where: {
                ownerId: req.userId!
            }
        });

        return res.status(200).json({
            message: "Successfully obtained user rooms",
            rooms
        });
    } catch (error) {
        console.error("Room fetching error", error);

        return res.status(500).json({
            message: "An error occurred while fetching user rooms"
        })
    }
});

router.get("/getRoomDetails/:roomId", authMiddleware, async (req, res) => {
    try {
        const roomId = req.params.roomId

        if (typeof roomId !== "string") {
            return res.status(400).json({
                message: "Invalid room ID"
            });
        }

        const room = await prisma.room.findUnique({
            where: {
                id: roomId
            }
        });

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        return res.status(200).json({
            message: "Successfully obtained room details",
            room
        });
    } catch (error) {
        console.error("Room fetching error:", error);
    }
});

export default router;