
const express = require("express");
const router = express.Router();

const {
  getAllProviders,
  getProviderById,
  updateProvider,
  deleteProvider
} = require("../controllers/providerController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get("/", getAllProviders);
router.get("/:id", getProviderById);
router.put("/:id", authMiddleware, authorizeRoles("provider", "admin"), updateProvider);
router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteProvider);

module.exports = router;
