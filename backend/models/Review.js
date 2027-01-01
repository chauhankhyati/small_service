const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    userId: {
        type: String,
        ref: "User",
        required: true
    },
    providerId: {
        type: String,
        ref: "Provider",
        required: true
    },
    serviceId: {
        type: String,
        ref: "Service",
        required: true
    },
    bookingId: {
        type: String,
        ref: "Booking",
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    review: {
        type: String,
        required: true
    }
});

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;
