const mongoose = require('mongoose');
const Message = require('../../models/Message');
const User = require('../../models/User');
const messageController = require('../../controllers/messageController');

const mockRequest = (body = {}, params = {}) => ({ body, params });

const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.setHeader = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

describe('Message Controller', () => {
  let user1, user2;

  beforeEach(async () => {
    user1 = await User.create({
      name: 'User One',
      email: 'user1@test.com',
      password: 'password123'
    });
    user2 = await User.create({
      name: 'User Two',
      email: 'user2@test.com',
      password: 'password123'
    });
  });

  describe('sendMessage', () => {
    it('should send a message successfully', async () => {
      const req = mockRequest({
        sender: user1._id.toString(),
        receiver: user2._id.toString(),
        content: 'Hello, this is a test message'
      });
      const res = mockResponse();

      await messageController.sendMessage(req, res);

      expect(res.status).toHaveBeenCalledWith(201);
      const message = res.json.mock.calls[0][0];
      expect(message.content).toBe('Hello, this is a test message');
    });

    it('should return 400 if required fields missing', async () => {
      const req = mockRequest({
        sender: user1._id.toString()
        
      });
      const res = mockResponse();

      await messageController.sendMessage(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ message: 'Missing required fields' });
    });
  });

  describe('getMessages', () => {
    beforeEach(async () => {
      await Message.create([
        { sender: user1._id, receiver: user2._id, content: 'Message 1' },
        { sender: user2._id, receiver: user1._id, content: 'Message 2' }
      ]);
    });

    it('should return messages between two users', async () => {
      const req = mockRequest({}, {
        userId: user1._id.toString(),
        otherUserId: user2._id.toString()
      });
      const res = mockResponse();

      await messageController.getMessages(req, res);

      expect(res.json).toHaveBeenCalled();
      const messages = res.json.mock.calls[0][0];
      expect(messages).toHaveLength(2);
    });

    it('should return 400 if user IDs missing', async () => {
      const req = mockRequest({}, { userId: user1._id.toString() });
      const res = mockResponse();

      await messageController.getMessages(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });
  });

  describe('markAsRead', () => {
    it('should mark a message as read', async () => {
      const message = await Message.create({
        sender: user1._id,
        receiver: user2._id,
        content: 'Unread message',
        read: false
      });

      const req = mockRequest({}, { messageId: message._id.toString() });
      const res = mockResponse();

      await messageController.markAsRead(req, res);

      expect(res.json).toHaveBeenCalled();
      expect(res.json.mock.calls[0][0].read).toBe(true);
    });

    it('should return 404 if message not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const req = mockRequest({}, { messageId: fakeId.toString() });
      const res = mockResponse();

      await messageController.markAsRead(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });

  describe('getUnreadCount', () => {
    beforeEach(async () => {
      await Message.create([
        { sender: user1._id, receiver: user2._id, content: 'Unread 1', read: false },
        { sender: user1._id, receiver: user2._id, content: 'Unread 2', read: false },
        { sender: user1._id, receiver: user2._id, content: 'Read', read: true }
      ]);
    });

    it('should return unread message count', async () => {
      const req = mockRequest({}, { userId: user2._id.toString() });
      const res = mockResponse();

      await messageController.getUnreadCount(req, res);

      expect(res.json).toHaveBeenCalledWith({ count: 2 });
    });

    it('should return 400 if user ID missing', async () => {
      const req = mockRequest({}, {});
      const res = mockResponse();

      await messageController.getUnreadCount(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });
  });
});
