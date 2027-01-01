const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Booking = require("../models/Booking");

dotenv.config();

const bookingData = [
    {
        _id: "B001",
        userId: "U001",
        providerId: "P001",
        serviceId: "S001",
        bookingDate: "2026-12-28",
        bookingTime: "10:00 AM",
        address: "Surendranagar",
        totalAmount: 1500,
        status: "pending"
    }
];

const seedBooking = async () => {
    try {
        await connectDB();

        await Booking.insertMany(bookingData);

        console.log("Booking Data Inserted Successfully");

    } catch (error) {
        console.log("Booking Seeder Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedBooking();