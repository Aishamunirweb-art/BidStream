'use strict';

const { Server } = require('socket.io');
const { verifyAccessToken } = require('./utils/jwt');
const logger = require('./utils/logger');

let io = null;

function initSocket(server) {
  io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.split(' ')[1];
    if (!token) {
      return next(new Error('Authentication token required'));
    }
    try {
      const decoded = verifyAccessToken(token);
      socket.user = decoded;
      next();
    } catch (err) {
      return next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    logger.info(`Socket connected: ${socket.id} (User: ${socket.user.id})`);

    // Join personal user room
    socket.join(`user:${socket.user.id}`);

    // Join auction room
    socket.on('join_auction', (auctionId) => {
      socket.join(`auction:${auctionId}`);
      logger.info(`Socket ${socket.id} joined auction:${auctionId}`);
    });

    socket.on('leave_auction', (auctionId) => {
      socket.leave(`auction:${auctionId}`);
    });

    socket.on('disconnect', () => {
      logger.info(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
}

function getIO() {
  return io;
}

function emitNewBid(auctionId, bidData) {
  if (io) {
    io.to(`auction:${auctionId}`).emit('bid:new', bidData);
  }
}

function emitNotification(userId, notification) {
  if (io) {
    io.to(`user:${userId}`).emit('notification:new', notification);
  }
}

function emitMessage(userId, message) {
  if (io) {
    io.to(`user:${userId}`).emit('message:new', message);
  }
}

module.exports = {
  initSocket,
  getIO,
  emitNewBid,
  emitNotification,
  emitMessage,
};
