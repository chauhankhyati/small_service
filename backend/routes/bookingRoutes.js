
const express = require("express");
const router = express.Router();

const {
  createBooking,
  getAllBookings,
  getBookingById,
  getUserBookings,
  getProviderBookings,
  updateBookingStatus,
  cancelBooking
} = require("../controllers/bookingController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post("/", authMiddleware, authorizeRoles("user"), createBooking);

router.get("/", authMiddleware, authorizeRoles("admin"), getAllBookings);
router.get("/user/:userId", authMiddleware, authorizeRoles("user", "admin"), getUserBookings);
router.get("/provider/:providerId", authMiddleware, authorizeRoles("provider", "admin"), getProviderBookings);

router.get("/:id", authMiddleware, getBookingById);
router.put("/:id/status", authMiddleware, authorizeRoles("provider", "admin"), updateBookingStatus);
router.patch("/:id/cancel", authMiddleware, authorizeRoles("user", "admin"), cancelBooking);

module.exports = router;
