
const express = require("express");
const router = express.Router();

const {
  registerProvider,
  getAllProviders,
  getProviderById,
  updateProvider,
  deleteProvider
} = require("../controllers/providerController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Provider Registration
router.post("/register", registerProvider);

// Get Providers
router.get("/", getAllProviders);
router.get("/:id", getProviderById);

// Update Provider
router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("provider", "admin"),
  updateProvider
);

// Delete Provider
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  deleteProvider
);

module.exports = router;
