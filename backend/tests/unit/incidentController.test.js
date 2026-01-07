const mongoose = require('mongoose');
const Incident = require('../../models/Incident');


describe('Incident Controller', () => {

  describe('create - model test', () => {
    it('should create a new incident with tracking ID', async () => {
      const incidentData = {
        trackingId: `TRK-${Date.now()}`,
        type: 'Fire',
        location: {
          address: '123 Test Street',
          coordinates: { lat: 6.9271, lng: 79.8612 }
        },
        description: 'Test fire incident',
        reportedBy: { name: 'John Doe', contact: '0771234567' },
        priority: 'High'
      };

      const incident = await Incident.create(incidentData);

      expect(incident.trackingId).toMatch(/^TRK-/);
      expect(incident.type).toBe('Fire');
      expect(incident.status).toBe('Received');
      expect(incident.priority).toBe('High');
    });

    it('should fail if required fields are missing', async () => {
      const incidentData = {
        trackingId: 'TRK-INCOMPLETE',
        type: 'Fire'
        
      };

      await expect(Incident.create(incidentData)).rejects.toThrow();
    });
  });

  describe('getAll - model test', () => {
    beforeEach(async () => {
      await Incident.create([
        {
          trackingId: 'TRK-001',
          type: 'Fire',
          location: { address: 'Location 1', coordinates: { lat: 6.9, lng: 79.8 } },
          description: 'Incident 1',
          reportedBy: { name: 'Reporter 1', contact: '0771111111' }
        },
        {
          trackingId: 'TRK-002',
          type: 'Medical',
          location: { address: 'Location 2', coordinates: { lat: 6.8, lng: 79.9 } },
          description: 'Incident 2',
          reportedBy: { name: 'Reporter 2', contact: '0772222222' }
        }
      ]);
    });

    it('should return all incidents', async () => {
      const incidents = await Incident.find().sort({ createdAt: -1 });
      expect(incidents).toHaveLength(2);
    });
  });

  describe('getById - model test', () => {
    it('should return an incident by ID', async () => {
      const incident = await Incident.create({
        trackingId: 'TRK-TEST',
        type: 'Police',
        location: { address: 'Test Location', coordinates: { lat: 6.9, lng: 79.8 } },
        description: 'Find this incident',
        reportedBy: { name: 'Finder', contact: '0773333333' }
      });

      const found = await Incident.findById(incident._id);
      expect(found.trackingId).toBe('TRK-TEST');
    });

    it('should return null if incident not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const found = await Incident.findById(fakeId);
      expect(found).toBeNull();
    });
  });

  describe('update - model test', () => {
    it('should update an incident', async () => {
      const incident = await Incident.create({
        trackingId: 'TRK-UPDATE',
        type: 'Fire',
        location: { address: 'Original Location', coordinates: { lat: 6.9, lng: 79.8 } },
        description: 'Original description',
        reportedBy: { name: 'Reporter', contact: '0774444444' },
        status: 'Received'
      });

      const updated = await Incident.findByIdAndUpdate(
        incident._id,
        { status: 'Dispatched', priority: 'Critical' },
        { new: true }
      );

      expect(updated.status).toBe('Dispatched');
      expect(updated.priority).toBe('Critical');
    });

    it('should return null if incident not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const updated = await Incident.findByIdAndUpdate(fakeId, { status: 'Dispatched' });
      expect(updated).toBeNull();
    });
  });

  describe('delete - model test', () => {
    it('should delete an incident', async () => {
      const incident = await Incident.create({
        trackingId: 'TRK-DELETE',
        type: 'Medical',
        location: { address: 'Delete Location', coordinates: { lat: 6.9, lng: 79.8 } },
        description: 'Delete this',
        reportedBy: { name: 'Deleter', contact: '0775555555' }
      });

      await Incident.findByIdAndDelete(incident._id);
      const deleted = await Incident.findById(incident._id);
      expect(deleted).toBeNull();
    });
  });
});
