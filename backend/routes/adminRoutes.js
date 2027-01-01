
const express = require("express");
const router = express.Router();

const {
  getDashboard,
  updateProviderStatus,
  getAllBookings,
  updateBookingStatus
} = require("../controllers/adminController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.use(authMiddleware, authorizeRoles("admin"));

router.get("/dashboard", getDashboard);
router.put("/providers/:id/status", updateProviderStatus);
router.get("/bookings", getAllBookings);
router.put("/bookings/:id/status", updateBookingStatus);

module.exports = router;
