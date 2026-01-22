const express = require("express");
const router = express.Router();
const incidentController = require("../controllers/incidentController");
const { authMiddleware, roleMiddleware } = require("../middleware/auth");

// Public route for citizen emergency reports (no auth required)
router.post("/report", incidentController.create);

// Protected route for dispatchers/admins
router.post(
  "/",
  authMiddleware,
  roleMiddleware("Dispatcher", "Admin"),
  incidentController.create,
);
router.get("/", authMiddleware, incidentController.getAll);
router.get("/:id", authMiddleware, incidentController.getById);
router.get("/track/:id", incidentController.trackIncident);
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("Dispatcher", "Admin", "Responder"),
  incidentController.update,
);
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("Dispatcher", "Admin"),
  incidentController.delete,
);
router.post(
  "/:id/assign",
  authMiddleware,
  roleMiddleware("Dispatcher", "Admin"),
  incidentController.assignResponder,
);

module.exports = router;
