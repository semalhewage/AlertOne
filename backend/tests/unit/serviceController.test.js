const mongoose = require('mongoose');
const Service = require('../../models/Service');
const serviceController = require('../../controllers/serviceController');

const mockRequest = (body = {}, params = {}) => ({ body, params });

const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('Service Controller', () => {

  describe('create', () => {
    it('should create a new service', async () => {
      const req = mockRequest({
        name: 'Fire Department',
        description: 'Emergency fire services',
        icon: 'flame',
        color: '#FF0000'
      });
      const res = mockResponse();

      await serviceController.create(req, res);

      expect(res.status).toHaveBeenCalledWith(201);
      const service = res.json.mock.calls[0][0];
      expect(service.name).toBe('Fire Department');
    });

    it('should return 400 if name or description missing', async () => {
      const req = mockRequest({ name: 'Test Service' });
      const res = mockResponse();

      await serviceController.create(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ 
        message: 'Name and description required' 
      });
    });

    it('should return 400 if service already exists', async () => {
      await Service.create({
        name: 'Existing Service',
        description: 'Already exists'
      });

      const req = mockRequest({
        name: 'Existing Service',
        description: 'Duplicate'
      });
      const res = mockResponse();

      await serviceController.create(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ 
        message: 'Service already exists' 
      });
    });
  });

  describe('getAll', () => {
    beforeEach(async () => {
      await Service.create([
        { name: 'Police', description: 'Police services' },
        { name: 'Medical', description: 'Medical services' }
      ]);
    });

    it('should return all services', async () => {
      const req = mockRequest();
      const res = mockResponse();

      await serviceController.getAll(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      const services = res.json.mock.calls[0][0];
      expect(services).toHaveLength(2);
    });
  });

  describe('update', () => {
    it('should update a service', async () => {
      const service = await Service.create({
        name: 'Old Name',
        description: 'Old description'
      });

      const req = mockRequest(
        { name: 'Updated Name', description: 'Updated description' },
        { id: service._id.toString() }
      );
      const res = mockResponse();

      await serviceController.update(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json.mock.calls[0][0].name).toBe('Updated Name');
    });

    it('should return 404 if service not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const req = mockRequest(
        { name: 'Test' },
        { id: fakeId.toString() }
      );
      const res = mockResponse();

      await serviceController.update(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });

    it('should return 400 if ID missing', async () => {
      const req = mockRequest({ name: 'Test' }, {});
      const res = mockResponse();

      await serviceController.update(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });
  });

  describe('delete', () => {
    it('should delete a service', async () => {
      const service = await Service.create({
        name: 'Delete Me',
        description: 'To be deleted'
      });

      const req = mockRequest({}, { id: service._id.toString() });
      const res = mockResponse();

      await serviceController.delete(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ 
        message: 'Service deleted successfully' 
      });

      const deleted = await Service.findById(service._id);
      expect(deleted).toBeNull();
    });

    it('should return 404 if service not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const req = mockRequest({}, { id: fakeId.toString() });
      const res = mockResponse();

      await serviceController.delete(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });
});
