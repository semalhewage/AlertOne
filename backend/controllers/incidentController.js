const Incident = require("../models/Incident");
const Vehicle = require("../models/Vehicle");
const socketModule = require("../socket");
const { createLog } = require("./logController");

exports.create = async (req, res) => {
  try {
    const { type, location, description, reportedBy, priority } = req.body;
    if (!type || !location || !description || !reportedBy) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const trackingId = `TRK-${Date.now()}`;
    const incident = new Incident({ ...req.body, trackingId });
    await incident.save();
    await incident.populate("assignedResponders assignedVehicles");

    const io = socketModule.getIO();
    if (io) {
      io.emit("incident-created", incident);
    }

    await createLog({
      action: "Incident Created",
      severity: "Info",
      user: req.user?.name || "Dispatcher",
      userId: req.user?._id,
      details: `Created incident ${incident.type} at ${
        incident.location?.address || "unknown location"
      }`,
      targetEntity: "Incident",
      targetEntityId: incident._id,
    });

    res.status(201).json(incident);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const incidents = await Incident.find()
      .populate("assignedResponders")
      .populate("assignedVehicles")
      .sort({ createdAt: -1 });
    res.status(200).json(incidents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: "Incident ID required" });
    }
    const incident = await Incident.findById(req.params.id)
      .populate("assignedResponders")
      .populate("assignedVehicles");
    if (!incident)
      return res.status(404).json({ message: "Incident not found" });
    res.status(200).json(incident);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: "Incident ID required" });
    }
    const oldIncident = await Incident.findById(req.params.id);
    const incident = await Incident.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("assignedResponders")
      .populate("assignedVehicles");
    if (!incident)
      return res.status(404).json({ message: "Incident not found" });

    const io = socketModule.getIO();

    // If incident is resolved, release all assigned vehicles
    if (
      req.body.status === "Resolved" &&
      oldIncident &&
      oldIncident.status !== "Resolved"
    ) {
      const vehicleIds = oldIncident.assignedVehicles || [];
      for (const vehicleId of vehicleIds) {
        const vehicle = await Vehicle.findByIdAndUpdate(
          vehicleId,
          { status: "Available" },
          { new: true },
        );
        if (io && vehicle) {
          io.emit("vehicle-updated", vehicle);
        }
      }
    }

    if (io) {
      io.emit("incident-updated", incident);
    }

    if (
      req.body.status &&
      oldIncident &&
      oldIncident.status !== req.body.status
    ) {
      await createLog({
        action: "Status Update",
        severity: "Success",
        user: req.user?.name || "Dispatcher",
        userId: req.user?._id,
        details: `Incident status changed from ${oldIncident.status} to ${req.body.status}`,
        targetEntity: "Incident",
        targetEntityId: incident._id,
      });
    } else if (req.body) {
      await createLog({
        action: "Incident Updated",
        severity: "Info",
        user: req.user?.name || "Dispatcher",
        userId: req.user?._id,
        details: `Updated incident ${incident.type}`,
        targetEntity: "Incident",
        targetEntityId: incident._id,
      });
    }

    res.status(200).json(incident);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.assignResponder = async (req, res) => {
  try {
    const { responderId, vehicleId } = req.body;
    if (!responderId && !vehicleId) {
      return res
        .status(400)
        .json({ message: "Responder ID or Vehicle ID required" });
    }
    if (!req.params.id) {
      return res.status(400).json({ message: "Incident ID required" });
    }
    const incident = await Incident.findById(req.params.id);
    if (!incident)
      return res.status(404).json({ message: "Incident not found" });

    if (responderId && !incident.assignedResponders.includes(responderId)) {
      incident.assignedResponders.push(responderId);
    }
    if (vehicleId && !incident.assignedVehicles.includes(vehicleId)) {
      incident.assignedVehicles.push(vehicleId);

      // Update vehicle status to Assigned
      const vehicle = await Vehicle.findByIdAndUpdate(
        vehicleId,
        { status: "Assigned" },
        { new: true },
      );

      // Emit vehicle update via socket
      const io = socketModule.getIO();
      if (io && vehicle) {
        io.emit("vehicle-updated", vehicle);
      }
    }

    await incident.save();
    await incident.populate("assignedResponders assignedVehicles");

    const io = socketModule.getIO();
    if (io) {
      io.emit("incident-updated", incident);
    }

    await createLog({
      action: "Responder Assigned",
      severity: "Success",
      user: req.user?.name || "Dispatcher",
      userId: req.user?._id,
      details: `Assigned ${responderId ? "responder" : ""}${responderId && vehicleId ? " and " : ""}${vehicleId ? "vehicle" : ""} to incident ${incident.type}`,
      targetEntity: "Incident",
      targetEntityId: incident._id,
    });

    res.status(200).json(incident);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: "Incident ID required" });
    }

    // First get the incident to access assigned vehicles
    const incidentToDelete = await Incident.findById(req.params.id);
    if (!incidentToDelete)
      return res.status(404).json({ message: "Incident not found" });

    const io = socketModule.getIO();

    // Release all assigned vehicles before deleting the incident
    const vehicleIds = incidentToDelete.assignedVehicles || [];
    for (const vehicleId of vehicleIds) {
      const vehicle = await Vehicle.findByIdAndUpdate(
        vehicleId,
        { status: "Available" },
        { new: true },
      );
      if (io && vehicle) {
        io.emit("vehicle-updated", vehicle);
      }
    }

    // Now delete the incident
    await Incident.findByIdAndDelete(req.params.id);

    if (io) {
      io.emit("incident-deleted", incidentToDelete._id);
    }

    await createLog({
      action: "Other",
      severity: "Warning",
      user: req.user?.name || "Dispatcher",
      userId: req.user?._id,
      details: `Deleted incident ${incidentToDelete.type} (${incidentToDelete._id})`,
      targetEntity: "Incident",
      targetEntityId: incidentToDelete._id,
    });

    res.status(200).json({ message: "Incident deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.trackIncident = async (req, res) => {
  try {
    const { id } = req.params;
    let incident;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      incident = await Incident.findById(id);
    }

    if (!incident) {
      incident = await Incident.findOne({ trackingId: id });
    }

    if (!incident) {
      return res.status(404).json({ message: "Incident not found" });
    }

    res.status(200).json(incident);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
