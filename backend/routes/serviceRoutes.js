
const express = require("express");
const router = express.Router();

const {
  createService,
  getAllServices,
  getServiceById,
  getServicesByProvider,
  getServicesByCategory,
  updateService,
  deleteService
} = require("../controllers/serviceController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get("/", getAllServices);
router.get("/provider/:providerId", getServicesByProvider);
router.get("/category/:categoryId", getServicesByCategory);
router.get("/:id", getServiceById);

router.post("/", authMiddleware, authorizeRoles("provider", "admin"), createService);
router.put("/:id", authMiddleware, authorizeRoles("provider", "admin"), updateService);
router.delete("/:id", authMiddleware, authorizeRoles("provider", "admin"), deleteService);

module.exports = router;
