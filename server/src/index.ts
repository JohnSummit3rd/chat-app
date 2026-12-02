import express from "express";
import http from 'http';
import cors from "cors";
import { Server } from "socket.io";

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
        io.emit("chat:message", data);
    });
    
    socket.on("disconnect", () => {
        console.log(`A user disconnected ${socket.id}`)
    });
});

server.listen(3001, () => {
    console.log("SERVER IS RUNNING");
});