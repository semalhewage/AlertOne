const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../../models/User');
const authController = require('../../controllers/authController');


const mockRequest = (body = {}, params = {}) => ({ body, params });

const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('Auth Controller', () => {

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const req = mockRequest({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        role: 'Dispatcher',
        dept: 'Police'
      });
      const res = mockResponse();

      await authController.register(req, res);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalled();
      const response = res.json.mock.calls[0][0];
      expect(response.token).toBeDefined();
      expect(response.user.email).toBe('test@example.com');
    });

    it('should return 400 if required fields are missing', async () => {
      const req = mockRequest({ name: 'Incomplete User' });
      const res = mockResponse();

      await authController.register(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ message: 'Missing required fields' });
    });

    it('should return 400 if user already exists', async () => {
      
      const hashedPassword = await bcrypt.hash('password123', 10);
      await User.create({
        name: 'Existing User',
        email: 'existing@example.com',
        password: hashedPassword,
        role: 'Responder'
      });

      const req = mockRequest({
        name: 'Duplicate User',
        email: 'existing@example.com',
        password: 'password123'
      });
      const res = mockResponse();

      await authController.register(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ message: 'User already exists' });
    });
  });

  describe('login', () => {
    beforeEach(async () => {
      const hashedPassword = await bcrypt.hash('password123', 10);
      await User.create({
        name: 'Login Test User',
        email: 'login@example.com',
        password: hashedPassword,
        role: 'Dispatcher'
      });
    });

    it('should login successfully with valid credentials', async () => {
      const req = mockRequest({
        email: 'login@example.com',
        password: 'password123'
      });
      const res = mockResponse();

      await authController.login(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalled();
      const response = res.json.mock.calls[0][0];
      expect(response.token).toBeDefined();
    });

    it('should return 400 if email or password is missing', async () => {
      const req = mockRequest({ email: 'login@example.com' });
      const res = mockResponse();

      await authController.login(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });

    it('should return 404 if user not found', async () => {
      const req = mockRequest({
        email: 'notexist@example.com',
        password: 'password123'
      });
      const res = mockResponse();

      await authController.login(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });

    it('should return 400 for invalid password', async () => {
      const req = mockRequest({
        email: 'login@example.com',
        password: 'wrongpassword'
      });
      const res = mockResponse();

      await authController.login(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ message: 'Invalid credentials' });
    });
  });

  describe('getAllUsers', () => {
    beforeEach(async () => {
      const hashedPassword = await bcrypt.hash('password123', 10);
      await User.create([
        { name: 'User A', email: 'usera@example.com', password: hashedPassword, role: 'Admin' },
        { name: 'User B', email: 'userb@example.com', password: hashedPassword, role: 'Responder' }
      ]);
    });

    it('should return all users without passwords', async () => {
      const req = mockRequest();
      const res = mockResponse();

      await authController.getAllUsers(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      const users = res.json.mock.calls[0][0];
      expect(users).toHaveLength(2);
      users.forEach(user => {
        expect(user.password).toBeUndefined();
      });
    });
  });

  describe('getUserById', () => {
    it('should return a user by ID', async () => {
      const hashedPassword = await bcrypt.hash('password123', 10);
      const user = await User.create({
        name: 'Find Me',
        email: 'findme@example.com',
        password: hashedPassword,
        role: 'Citizen'
      });

      const req = mockRequest({}, { id: user._id.toString() });
      const res = mockResponse();

      await authController.getUserById(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      const foundUser = res.json.mock.calls[0][0];
      expect(foundUser.email).toBe('findme@example.com');
      expect(foundUser.password).toBeUndefined();
    });

    it('should return 404 if user not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const req = mockRequest({}, { id: fakeId.toString() });
      const res = mockResponse();

      await authController.getUserById(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });

  describe('deleteUser', () => {
    it('should delete a user successfully', async () => {
      const hashedPassword = await bcrypt.hash('password123', 10);
      const user = await User.create({
        name: 'Delete Me',
        email: 'deleteme@example.com',
        password: hashedPassword,
        role: 'Responder'
      });

      const req = mockRequest({}, { id: user._id.toString() });
      const res = mockResponse();

      await authController.deleteUser(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      const deletedUser = await User.findById(user._id);
      expect(deletedUser).toBeNull();
    });
  });
});
