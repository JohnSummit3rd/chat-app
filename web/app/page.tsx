"use client";

import { useState, useEffect, useRef } from "react";
import { io, type Socket } from "socket.io-client";

import type { Message } from "../types/message";

export default function Home() {
  const socketRef = useRef<Socket | null>(null);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  const sendMessage = () => {
    const socket = socketRef.current;

    if (!socket || draft.trim() === "") {
      return;
    }

    socket.emit("chat:send", draft);
    setDraft("");
  }

  useEffect(() => {
    const socket = io("http://localhost:3001");
    socketRef.current = socket;

    const handleMsgReceived = (data: Message) => {
      setMessages((prevMessages) => [...prevMessages, data]);
    }
    socket.on("chat:message", handleMsgReceived);

    return () => {
      socket.off("chat:message", handleMsgReceived);
      socket.disconnect();
      socketRef.current = null;
    }
  }, []);

  return (
    <div>
      <h1 className="text-red-500">ChatApp</h1>

      <input 
        placeholder="Message..." 
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") { 
            sendMessage();
          }
        }}
      />
      <button onClick={sendMessage}>Send Message</button>

      <h1>Messages: </h1>
      {messages.map((msg) => (
        <p key={msg.id}>{msg.content}</p>
      ))}
    </div>
  );
}
