const request = require('supertest');
const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../../models/User');
const authController = require('../../controllers/authController');


const app = express();
app.use(express.json());


app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);
app.get('/api/auth/users', authController.getAllUsers);
app.get('/api/auth/users/:id', authController.getUserById);
app.delete('/api/auth/users/:id', authController.deleteUser);

describe('Auth API Integration Tests', () => {

  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Integration Test User',
          email: 'integration@test.com',
          password: 'password123',
          role: 'Dispatcher',
          dept: 'Police'
        });

      expect(response.status).toBe(201);
      expect(response.body.token).toBeDefined();
      expect(response.body.user.email).toBe('integration@test.com');
    });

    it('should return 400 for missing fields', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({ name: 'Incomplete User' });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Missing required fields');
    });

    it('should return 400 for duplicate email', async () => {
      const hashedPassword = await bcrypt.hash('password123', 10);
      await User.create({
        name: 'Existing',
        email: 'duplicate@test.com',
        password: hashedPassword,
        role: 'Responder'
      });

      const response = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Duplicate User',
          email: 'duplicate@test.com',
          password: 'password123'
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('User already exists');
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      const hashedPassword = await bcrypt.hash('loginpass123', 10);
      await User.create({
        name: 'Login Test User',
        email: 'logintest@test.com',
        password: hashedPassword,
        role: 'Admin'
      });
    });

    it('should login successfully with valid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'logintest@test.com',
          password: 'loginpass123'
        });

      expect(response.status).toBe(200);
      expect(response.body.token).toBeDefined();
      expect(response.body.user.role).toBe('Admin');
    });

    it('should return 404 for non-existent user', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'notexist@test.com',
          password: 'password123'
        });

      expect(response.status).toBe(404);
    });

    it('should return 400 for wrong password', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'logintest@test.com',
          password: 'wrongpassword'
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Invalid credentials');
    });
  });

  describe('GET /api/auth/users', () => {
    beforeEach(async () => {
      const hashedPassword = await bcrypt.hash('pass123', 10);
      await User.create([
        { name: 'User A', email: 'usera@test.com', password: hashedPassword, role: 'Dispatcher' },
        { name: 'User B', email: 'userb@test.com', password: hashedPassword, role: 'Responder' }
      ]);
    });

    it('should return all users', async () => {
      const response = await request(app).get('/api/auth/users');

      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(2);
      expect(response.body[0].password).toBeUndefined();
    });
  });
});
