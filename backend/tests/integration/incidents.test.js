const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const Incident = require('../../models/Incident');


const app = express();
app.use(express.json());


app.post('/api/incidents', async (req, res) => {
  try {
    const { type, location, description, reportedBy, priority } = req.body;
    if (!type || !location || !description || !reportedBy) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const trackingId = `TRK-${Date.now()}`;
    const incident = new Incident({ ...req.body, trackingId });
    await incident.save();
    res.status(201).json(incident);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/incidents', async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ createdAt: -1 });
    res.status(200).json(incidents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/incidents/:id', async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    res.status(200).json(incident);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/incidents/:id', async (req, res) => {
  try {
    const incident = await Incident.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    res.status(200).json(incident);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/incidents/:id', async (req, res) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    res.status(200).json({ message: 'Incident deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

describe('Incidents API Integration Tests', () => {

  describe('POST /api/incidents', () => {
    it('should create a new incident', async () => {
      const response = await request(app)
        .post('/api/incidents')
        .send({
          type: 'Fire',
          location: {
            address: '123 Integration Street',
            coordinates: { lat: 6.9271, lng: 79.8612 }
          },
          description: 'Integration test fire',
          reportedBy: { name: 'API Tester', contact: '0771234567' },
          priority: 'High'
        });

      expect(response.status).toBe(201);
      expect(response.body.trackingId).toMatch(/^TRK-/);
      expect(response.body.type).toBe('Fire');
      expect(response.body.status).toBe('Received');
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/incidents')
        .send({ type: 'Fire' });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Missing required fields');
    });
  });

  describe('GET /api/incidents', () => {
    beforeEach(async () => {
      await Incident.create([
        {
          trackingId: 'TRK-INT-001',
          type: 'Medical',
          location: { address: 'Loc 1', coordinates: { lat: 6.9, lng: 79.8 } },
          description: 'Test 1',
          reportedBy: { name: 'Reporter 1', contact: '0771111111' }
        },
        {
          trackingId: 'TRK-INT-002',
          type: 'Police',
          location: { address: 'Loc 2', coordinates: { lat: 6.8, lng: 79.9 } },
          description: 'Test 2',
          reportedBy: { name: 'Reporter 2', contact: '0772222222' }
        }
      ]);
    });

    it('should return all incidents', async () => {
      const response = await request(app).get('/api/incidents');

      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(2);
    });
  });

  describe('GET /api/incidents/:id', () => {
    it('should return an incident by ID', async () => {
      const incident = await Incident.create({
        trackingId: 'TRK-INT-SINGLE',
        type: 'Coast Guard',
        location: { address: 'Beach', coordinates: { lat: 6.9, lng: 79.8 } },
        description: 'Rescue operation',
        reportedBy: { name: 'Beach Guard', contact: '0773333333' }
      });

      const response = await request(app).get(`/api/incidents/${incident._id}`);

      expect(response.status).toBe(200);
      expect(response.body.trackingId).toBe('TRK-INT-SINGLE');
    });

    it('should return 404 for non-existent incident', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app).get(`/api/incidents/${fakeId}`);

      expect(response.status).toBe(404);
    });
  });

  describe('PUT /api/incidents/:id', () => {
    it('should update an incident', async () => {
      const incident = await Incident.create({
        trackingId: 'TRK-INT-UPDATE',
        type: 'Fire',
        location: { address: 'Update Location', coordinates: { lat: 6.9, lng: 79.8 } },
        description: 'To be updated',
        reportedBy: { name: 'Updater', contact: '0774444444' },
        status: 'Received'
      });

      const response = await request(app)
        .put(`/api/incidents/${incident._id}`)
        .send({ status: 'Dispatched', priority: 'Critical' });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('Dispatched');
      expect(response.body.priority).toBe('Critical');
    });
  });

  describe('DELETE /api/incidents/:id', () => {
    it('should delete an incident', async () => {
      const incident = await Incident.create({
        trackingId: 'TRK-INT-DELETE',
        type: 'Medical',
        location: { address: 'Delete Me', coordinates: { lat: 6.9, lng: 79.8 } },
        description: 'To be deleted',
        reportedBy: { name: 'Deleter', contact: '0775555555' }
      });

      const response = await request(app).delete(`/api/incidents/${incident._id}`);

      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Incident deleted successfully');

      const deleted = await Incident.findById(incident._id);
      expect(deleted).toBeNull();
    });
  });
});
