const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Review = require("../models/Review");

dotenv.config();

const reviewData = [
    {
        _id: "R001",
        userId: "U001",
        providerId: "P001",
        serviceId: "S001",
        bookingId: "B001",
        rating: 5,
        review: "Excellent service and professional work"
    }
];

const seedReview = async () => {
    try {
        await connectDB();

        await Review.insertMany(reviewData);

        console.log("Review Data Inserted Successfully");

    } catch (error) {
        console.log("Review Seeder Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedReview();