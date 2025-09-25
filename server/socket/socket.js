// server/socket/socket.js
import { Server } from "socket.io";

export const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:3000", // your client URL
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Message sending event (existing)
    socket.on("send-msg", (data) => {
      socket.to(data.recipientId).emit("receive-msg", data);
    });

    // Typing event
    socket.on("typing", (data) => {
      socket.to(data.recipientId).emit("typing", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });

  return io;
};
