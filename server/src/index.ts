import express from "express";
// import http from 'http';
import cors from "cors";
// import { Server } from "socket.io";
// import { randomUUID } from "crypto";
// import { prisma } from "./lib/prisma.js";

// import type { Message } from "../src/types/message.ts";
import authRoutes from "./routes/authRoutes.js";
import roomRoutes from "./routes/roomRoutes.js";

const CLIENT_ORIGIN = "http://localhost:3000";

const app = express();
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

// API Routes 
app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRoutes);

// const server = http.createServer(app);
// const io =  new Server(server, {
//     cors: {
//         origin: CLIENT_ORIGIN,
//     }
// });

// io.on("connection", (socket) => {
//     console.log(`A user connected ${socket.id}`)

//     socket.on("chat:send", async (data) => {
//         if (typeof data !== "string" || data.trim() === "" || data.trim().length > 2000) {   
//             return;
//         }

//         const room = await prisma.room.findUnique({
//             where: { name: "general" }
//         });

//         const user = await prisma.user.findUnique({
//             where: { username: "testuser" }
//         });

//         if (!room || !user) {
//             return;
//         }

//         const message = await prisma.message.create({
//             data: {
//                 content: data,
//                 roomId: room.id,
//                 userId: user.id
//             }
//         });

//         const newMessage: Message = {
//             id: message.id,
//             content: message.content,
//             createdAt: message.createdAt.toISOString()
//         }

//         io.emit("chat:message", newMessage);
//     });
    
//     socket.on("disconnect", () => {
//         console.log(`A user disconnected ${socket.id}`)
//     });
// });

// server.listen(3001, () => {
//     console.log("SERVER IS RUNNING");
// });
app.listen(3001, () => {
    console.log("SERVER IS RUNNING");
});