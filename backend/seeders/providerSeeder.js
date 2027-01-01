const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Provider = require("../models/Provider");

dotenv.config();

const providerData = [
    {
        _id: "P001",
        userId: "U002",
        name: "kevin patel",
        email: "kevin@gmail.com",
        phone: "9876543211",
        address: "Rajkot",
        experience: "5 years",
        description: "Professional Electrician",
        status: "approved"
    }
];

const seedProvider = async () => {
    try {
        await connectDB();

        await Provider.insertMany(providerData);

        console.log("Provider Data Inserted Successfully");
    } catch (error) {
        console.log("Seeder Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedProvider();