const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Category = require("../models/Category");

dotenv.config();

const categoryData = [
    {
        _id: "C001",
        categoryName: "Home Cleaning",
        description: "Home cleaning services",
        status: "active"
    }
];

const seedCategory = async () => {
    try {
        await connectDB();

        await Category.insertMany(categoryData);

        console.log("Category Data Inserted Successfully");

    } catch (error) {
        console.log("Category Seeder Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedCategory();