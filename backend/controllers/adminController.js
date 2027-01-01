
const User = require("../models/User");
const Provider = require("../models/Provider");
const Category = require("../models/Category");
const Service = require("../models/Service");
const Booking = require("../models/Booking");
const Review = require("../models/Review");

// ADMIN DASHBOARD
const getDashboard = async (req, res) => {
    try {
        const users = await User.countDocuments();
        const providers = await Provider.countDocuments();
        const categories = await Category.countDocuments();
        const services = await Service.countDocuments();
        const bookings = await Booking.countDocuments();
        const reviews = await Review.countDocuments();

        res.status(200).json({
            success: true,
            data: {
                totalUsers: users,
                totalProviders: providers,
                totalCategories: categories,
                totalServices: services,
                totalBookings: bookings,
                totalReviews: reviews
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// APPROVE OR REJECT PROVIDER
const updateProviderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["approved", "rejected", "pending"].includes(status)) {
            return res.status(400).json({
                message: "Invalid provider status"
            });
        }

        const provider = await Provider.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!provider) {
            return res.status(404).json({
                message: "Provider not found"
            });
        }

        res.status(200).json({
            success: true,
            message: `Provider ${status} successfully`,
            data: provider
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
            message: "Booking status updated",
            data: booking
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDashboard,
    updateProviderStatus,
    getAllBookings,
    updateBookingStatus
};
