const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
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
    bookingDate: {
        type: String,
        required: true
    },
    bookingTime: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    totalAmount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "confirmed", "completed", "cancelled"],
        default: "pending"
    }
});

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;