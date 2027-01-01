
const Review = require("../models/Review");
const Booking = require("../models/Booking");

// CREATE REVIEW
const createReview = async (req, res) => {
    try {
        const {
            _id,
            userId,
            providerId,
            serviceId,
            bookingId,
            rating,
            review
        } = req.body;

        const booking = await Booking.findById(bookingId);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        if (booking.userId !== userId ||
            booking.providerId !== providerId ||
            booking.serviceId !== serviceId) {
            return res.status(400).json({
                message: "Booking details do not match"
            });
        }

        if (booking.status !== "completed") {
            return res.status(400).json({
                message: "Only completed bookings can be reviewed"
            });
        }

        const existingReview = await Review.findOne({ bookingId });

        if (existingReview) {
            return res.status(400).json({
                message: "Review already submitted"
            });
        }

        const newReview = await Review.create({
            _id,
            userId,
            providerId,
            serviceId,
            bookingId,
            rating,
            review
        });

        res.status(201).json({
            success: true,
            message: "Review submitted successfully",
            data: newReview
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL REVIEWS
const getAllReviews = async (req, res) => {
    try {
        const reviews = await Review.find();

        res.status(200).json({
            success: true,
            count: reviews.length,
            data: reviews
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET REVIEW BY ID
const getReviewById = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        res.status(200).json({
            success: true,
            data: review
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET REVIEWS BY PROVIDER
const getProviderReviews = async (req, res) => {
    try {
        const reviews = await Review.find({
            providerId: req.params.providerId
        });

        res.status(200).json({
            success: true,
            count: reviews.length,
            data: reviews
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE REVIEW
const updateReview = async (req, res) => {
    try {
        const { rating, review } = req.body;

        const updatedReview = await Review.findByIdAndUpdate(
            req.params.id,
            { rating, review },
            { new: true, runValidators: true }
        );

        if (!updatedReview) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Review updated successfully",
            data: updatedReview
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE REVIEW
const deleteReview = async (req, res) => {
    try {
        const review = await Review.findByIdAndDelete(req.params.id);

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Review deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createReview,
    getAllReviews,
    getReviewById,
    getProviderReviews,
    updateReview,
    deleteReview
};
