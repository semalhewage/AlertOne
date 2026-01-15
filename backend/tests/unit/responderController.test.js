const mongoose = require("mongoose");
const Responder = require("../../models/Responder");
const responderController = require("../../controllers/responderController");

const mockRequest = (body = {}, params = {}) => ({ body, params });

const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("Responder Controller", () => {
  describe("register", () => {
    it("should create a new responder", async () => {
      const req = mockRequest({
        name: "John Responder",
        role: "Firefighter",
        department: "Fire",
        contact: "0771234567",
        stationLocation: {
          name: "Central Fire Station",
          latitude: 6.9271,
          longitude: 79.8612,
        },
        email: "john@example.com",
        password: "password123",
      });
      const res = mockResponse();

      await responderController.register(req, res);

      expect(res.status).toHaveBeenCalledWith(201);
      const responder = res.json.mock.calls[0][0];
      expect(responder.name).toBe("John Responder");
      expect(responder.status).toBe("Off Duty");
    });

    it("should return 400 if required fields missing", async () => {
      const req = mockRequest({
        name: "Test Responder",
      });
      const res = mockResponse();

      await responderController.register(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });

    it("should return 400 if station location is missing", async () => {
      const req = mockRequest({
        name: "Test Responder",
        role: "Officer",
        department: "Police",
        contact: "0771111111",
      });
      const res = mockResponse();

      await responderController.register(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });
  });

  describe("getAll", () => {
    beforeEach(async () => {
      await Responder.create([
        {
          name: "Responder 1",
          role: "Officer",
          department: "Police",
          contact: "0771111111",
          stationLocation: {
            name: "Station 1",
            latitude: 6.9,
            longitude: 79.8,
          },
        },
        {
          name: "Responder 2",
          role: "Paramedic",
          department: "Medical",
          contact: "0772222222",
          stationLocation: {
            name: "Station 2",
            latitude: 6.8,
            longitude: 79.9,
          },
        },
      ]);
    });

    it("should return all responders", async () => {
      const req = mockRequest();
      const res = mockResponse();

      await responderController.getAll(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      const responders = res.json.mock.calls[0][0];
      expect(responders).toHaveLength(2);
    });
  });

  describe("update", () => {
    it("should update a responder", async () => {
      const responder = await Responder.create({
        name: "Update Me",
        role: "Officer",
        department: "Police",
        contact: "0774444444",
        status: "Off Duty",
        stationLocation: {
          name: "Update Station",
          latitude: 6.9,
          longitude: 79.8,
        },
      });

      const req = mockRequest(
        { status: "On Duty", role: "Senior Officer" },
        { id: responder._id.toString() }
      );
      const res = mockResponse();

      await responderController.update(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json.mock.calls[0][0].status).toBe("On Duty");
      expect(res.json.mock.calls[0][0].role).toBe("Senior Officer");
    });

    it("should return 404 if responder not found", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const req = mockRequest({ status: "On Duty" }, { id: fakeId.toString() });
      const res = mockResponse();

      await responderController.update(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });

    it("should return 400 if ID is missing", async () => {
      const req = mockRequest({ status: "On Duty" }, {});
      const res = mockResponse();

      await responderController.update(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });
  });

  describe("delete", () => {
    it("should delete a responder", async () => {
      const responder = await Responder.create({
        name: "Delete Me",
        role: "Trainee",
        department: "Medical",
        contact: "0775555555",
        stationLocation: {
          name: "Delete Station",
          latitude: 6.9,
          longitude: 79.8,
        },
      });

      const req = mockRequest({}, { id: responder._id.toString() });
      const res = mockResponse();

      await responderController.delete(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      const deleted = await Responder.findById(responder._id);
      expect(deleted).toBeNull();
    });

    it("should return 404 if responder not found", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const req = mockRequest({}, { id: fakeId.toString() });
      const res = mockResponse();

      await responderController.delete(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });
});
