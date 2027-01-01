const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Service = require("../models/Service");

dotenv.config();

const serviceData = [
    {
        _id: "S001",
        providerId: "P001",
        categoryId: "C001",
        serviceName: "Deep Home Cleaning",
        description: "Complete home cleaning service",
        price: 1500,
        duration: "3 hours",
        status: "active"
    }
];

const seedService = async () => {
    try {
        await connectDB();

        await Service.insertMany(serviceData);

        console.log("Service Data Inserted Successfully");

    } catch (error) {
        console.log("Service Seeder Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedService();