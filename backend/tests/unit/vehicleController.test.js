const mongoose = require('mongoose');
const Vehicle = require('../../models/Vehicle');
const vehicleController = require('../../controllers/vehicleController');

const mockRequest = (body = {}, params = {}) => ({ body, params });

const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('Vehicle Controller', () => {

  describe('createVehicle', () => {
    it('should create a new vehicle', async () => {
      const req = mockRequest({
        vehicleId: 'VEH-001',
        type: 'Fire Truck',
        service: 'Fire',
        status: 'Available'
      });
      const res = mockResponse();

      await vehicleController.createVehicle(req, res);

      expect(res.status).toHaveBeenCalledWith(201);
      const vehicle = res.json.mock.calls[0][0];
      expect(vehicle.vehicleId).toBe('VEH-001');
      expect(vehicle.type).toBe('Fire Truck');
    });

    it('should return 400 if required fields missing', async () => {
      const req = mockRequest({ vehicleId: 'VEH-002' });
      const res = mockResponse();

      await vehicleController.createVehicle(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });

    it('should return 400 if vehicle ID already exists', async () => {
      await Vehicle.create({
        vehicleId: 'VEH-DUP',
        type: 'Ambulance',
        service: 'Medical'
      });

      const req = mockRequest({
        vehicleId: 'VEH-DUP',
        type: 'Another Type',
        service: 'Fire'
      });
      const res = mockResponse();

      await vehicleController.createVehicle(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ message: 'Vehicle ID already exists' });
    });
  });

  describe('getAllVehicles', () => {
    beforeEach(async () => {
      await Vehicle.create([
        { vehicleId: 'VEH-001', type: 'Ambulance', service: 'Medical' },
        { vehicleId: 'VEH-002', type: 'Police Car', service: 'Police' }
      ]);
    });

    it('should return all vehicles', async () => {
      const req = mockRequest();
      const res = mockResponse();

      await vehicleController.getAllVehicles(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      const vehicles = res.json.mock.calls[0][0];
      expect(vehicles).toHaveLength(2);
    });
  });

  describe('updateVehicle', () => {
    it('should update a vehicle', async () => {
      const vehicle = await Vehicle.create({
        vehicleId: 'VEH-UPDATE',
        type: 'Old Type',
        service: 'Fire',
        status: 'Available'
      });

      const req = mockRequest(
        { status: 'Maintenance', type: 'Updated Type' },
        { id: vehicle._id.toString() }
      );
      const res = mockResponse();

      await vehicleController.updateVehicle(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json.mock.calls[0][0].status).toBe('Maintenance');
    });

    it('should return 404 if vehicle not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const req = mockRequest({ status: 'Maintenance' }, { id: fakeId.toString() });
      const res = mockResponse();

      await vehicleController.updateVehicle(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });

  describe('deleteVehicle', () => {
    it('should delete a vehicle', async () => {
      const vehicle = await Vehicle.create({
        vehicleId: 'VEH-DELETE',
        type: 'Delete Me',
        service: 'Police'
      });

      const req = mockRequest({}, { id: vehicle._id.toString() });
      const res = mockResponse();

      await vehicleController.deleteVehicle(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      const deleted = await Vehicle.findById(vehicle._id);
      expect(deleted).toBeNull();
    });

    it('should return 404 if vehicle not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const req = mockRequest({}, { id: fakeId.toString() });
      const res = mockResponse();

      await vehicleController.deleteVehicle(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });
});
