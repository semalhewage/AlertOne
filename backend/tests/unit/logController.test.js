const mongoose = require('mongoose');
const Log = require('../../models/Log');
const logController = require('../../controllers/logController');

const mockRequest = (body = {}, params = {}, query = {}) => ({ body, params, query });

const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.setHeader = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

describe('Log Controller', () => {

  describe('getAll', () => {
    beforeEach(async () => {
      await Log.create([
        { action: 'User Login', severity: 'Info', user: 'User1', details: 'Logged in' },
        { action: 'Incident Created', severity: 'Success', user: 'User2', details: 'New incident' },
        { action: 'System Alert', severity: 'Critical', user: 'System', details: 'Error occurred' }
      ]);
    });

    it('should return all logs with pagination', async () => {
      const req = mockRequest({}, {}, { page: 1, limit: 10 });
      const res = mockResponse();

      await logController.getAll(req, res);

      expect(res.json).toHaveBeenCalled();
      const response = res.json.mock.calls[0][0];
      expect(response.logs).toHaveLength(3);
      expect(response.pagination).toBeDefined();
    });

    it('should filter logs by severity', async () => {
      const req = mockRequest({}, {}, { severity: 'Critical' });
      const res = mockResponse();

      await logController.getAll(req, res);

      const response = res.json.mock.calls[0][0];
      expect(response.logs).toHaveLength(1);
      expect(response.logs[0].severity).toBe('Critical');
    });

    it('should search logs by details', async () => {
      const req = mockRequest({}, {}, { search: 'incident' });
      const res = mockResponse();

      await logController.getAll(req, res);

      const response = res.json.mock.calls[0][0];
      expect(response.logs.length).toBeGreaterThan(0);
    });
  });

  describe('getById', () => {
    it('should return a log by ID', async () => {
      const log = await Log.create({
        action: 'User Login',
        severity: 'Info',
        user: 'TestUser',
        details: 'Test login details'
      });

      const req = mockRequest({}, { id: log._id.toString() });
      const res = mockResponse();

      await logController.getById(req, res);

      expect(res.json).toHaveBeenCalled();
      expect(res.json.mock.calls[0][0].action).toBe('User Login');
    });

    it('should return 404 if log not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const req = mockRequest({}, { id: fakeId.toString() });
      const res = mockResponse();

      await logController.getById(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });

    it('should return 400 if ID missing', async () => {
      const req = mockRequest({}, {});
      const res = mockResponse();

      await logController.getById(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });
  });

  describe('getStats', () => {
    beforeEach(async () => {
      await Log.create([
        { action: 'User Login', severity: 'Info', user: 'User1', details: 'User logged in' },
        { action: 'System Alert', severity: 'Critical', user: 'System', details: 'System error' },
        { action: 'Status Update', severity: 'Warning', user: 'User2', details: 'Warning message' }
      ]);
    });

    it('should return log statistics', async () => {
      const req = mockRequest();
      const res = mockResponse();

      await logController.getStats(req, res);

      expect(res.json).toHaveBeenCalled();
      const stats = res.json.mock.calls[0][0];
      expect(stats.totalLogs).toBe(3);
      expect(stats.bySeverity).toBeDefined();
    });
  });
});

