require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const socketModule = require("./socket");

// Import routes
const authRoutes = require("./routes/auth");
const incidentRoutes = require("./routes/incidents");
const responderRoutes = require("./routes/responders");
const vehicleRoutes = require("./routes/vehicles");
const messageRoutes = require("./routes/messages");
const logRoutes = require("./routes/logs");
const serviceRoutes = require("./routes/services");
const dashboardRoutes = require("./routes/dashboard");

const app = express();
const server = http.createServer(app);

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  },
});

// Store io instance for use in controllers
socketModule.setIO(io);

// Socket.IO connection handling
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("join", (userId) => {
    socket.join(userId);
    socket.userId = userId; // Store userId for disconnect handling
    console.log(`User ${userId} joined their room`);
    // Notify others that user is online
    socket.broadcast.emit("user-online", userId);
  });

  // Handle sending messages in real-time
  socket.on("send-message", ({ receiver, message }) => {
    io.to(receiver).emit("new-message", message);
  });

  // Handle typing indicators
  socket.on("typing", ({ userId, receiverId, isTyping }) => {
    io.to(receiverId).emit("typing-status", { userId, isTyping });
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
    // Notify others that user is offline
    if (socket.userId) {
      socket.broadcast.emit("user-offline", socket.userId);
    }
  });
});

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/incidents", incidentRoutes);
app.use("/api/responders", responderRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/logs", logRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/alertone";
const PORT = process.env.PORT || 3000;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

module.exports = { app, server };
