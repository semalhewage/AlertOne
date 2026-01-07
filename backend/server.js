require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const authRoutes = require('./routes/auth');
const vehicleRoutes = require('./routes/vehicles');
const responderRoutes = require('./routes/responders');
const serviceRoutes = require('./routes/services');
const incidentRoutes = require('./routes/incidents');
const messageRoutes = require('./routes/messages');
const dashboardRoutes = require('./routes/dashboard');
const logRoutes = require('./routes/logs');

const app = express();
const server = http.createServer(app);
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const io = new Server(server, {
  cors: {
    origin: FRONTEND_URL,
    credentials: true,
  },
});


const socketModule = require('./socket');
socketModule.setIO(io);

app.use(express.json());

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/responders', responderRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/logs', logRoutes);

app.get('/', (req, res) => {
  res.json({ mssg: 'Welcome to the app' });
});

const onlineUsers = new Map();

io.on('connection', (socket) => {
  

  socket.on('join', (userId) => {
    
    onlineUsers.set(userId, socket.id);
    socket.join(userId);
    io.emit('user-online', userId);
  });

  socket.on('send-message', async (data) => {
    
    const receiverSocketId = onlineUsers.get(data.receiver);
    
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('new-message', data.message);
      
    } else {
      
    }
  });

  socket.on('typing', (data) => {
    const receiverSocketId = onlineUsers.get(data.receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('typing-status', {
        userId: data.userId,
        isTyping: data.isTyping,
      });
    }
  });

  socket.on('mark-read', (data) => {
    const senderSocketId = onlineUsers.get(data.senderId);
    if (senderSocketId) {
      io.to(senderSocketId).emit('message-read', data.messageId);
    }
  });

  socket.on('disconnect', () => {
    for (const [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        io.emit('user-offline', userId);
        break;
      }
    }
  });
});

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    server.listen(PORT, () => {
      
    });
  })
  .catch((error) => {
    console.error('Database connection error:', error);
    process.exit(1);
  });
