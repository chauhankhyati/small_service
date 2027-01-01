
const Booking = require("../models/Booking");
const Service = require("../models/Service");

// CREATE BOOKING
const createBooking = async (req, res) => {
    try {
        const {
            _id,
            userId,
            providerId,
            serviceId,
            bookingDate,
            bookingTime,
            address
        } = req.body;

        const service = await Service.findById(serviceId);

        if (!service || service.status !== "active") {
            return res.status(404).json({
                message: "Active service not found"
            });
        }

        if (service.providerId !== providerId) {
            return res.status(400).json({
                message: "Provider does not match service"
            });
        }

        const booking = await Booking.create({
            _id,
            userId,
            providerId,
            serviceId,
            bookingDate,
            bookingTime,
            address,
            totalAmount: service.price,
            status: "pending"
        });

        res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: booking
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL BOOKINGS
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find();

        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET BOOKING BY ID
const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.status(200).json({
            success: true,
            data: booking
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET USER BOOKINGS
const getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            userId: req.params.userId
        });

        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET PROVIDER BOOKINGS
const getProviderBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            providerId: req.params.providerId
        });

        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE BOOKING STATUS
const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatus = [
            "pending",
            "confirmed",
            "completed",
            "cancelled"
        ];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: "Invalid booking status"
            });
        }

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Booking status updated successfully",
            data: booking
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// CANCEL BOOKING
const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        if (booking.status === "completed") {
            return res.status(400).json({
                message: "Completed booking cannot be cancelled"
            });
        }

        booking.status = "cancelled";
        await booking.save();

        res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
            data: booking
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooking,
    getAllBookings,
    getBookingById,
    getUserBookings,
    getProviderBookings,
    updateBookingStatus,
    cancelBooking
};
