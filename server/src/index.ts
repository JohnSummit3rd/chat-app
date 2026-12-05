import express from "express";
import http from 'http';
import cors from "cors";
import { Server } from "socket.io";
import { randomUUID } from "crypto";

import type { Message } from "../src/types/message.ts";

const CLIENT_ORIGIN = "http://localhost:3000";

const app = express();
app.use(cors({ origin: CLIENT_ORIGIN }));

const server = http.createServer(app);
const io =  new Server(server, {
    cors: {
        origin: CLIENT_ORIGIN,
    }
});

io.on("connection", (socket) => {
    console.log(`A user connected ${socket.id}`)

    socket.on("chat:send", (data) => {
        if (typeof data !== "string" || data.trim() === "" || data.trim().length > 2000) {   
            return;
        }

        const newMessage: Message = {
            id: randomUUID(),
            content: data,
            createdAt: new Date().toISOString(),
        };


        io.emit("chat:message", newMessage);
    });
    
    socket.on("disconnect", () => {
        console.log(`A user disconnected ${socket.id}`)
    });
});

server.listen(3001, () => {
    console.log("SERVER IS RUNNING");
});