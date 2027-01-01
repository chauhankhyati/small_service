
require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env")
});

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const userSeeder = async () => {
  try {
    console.log("Mongo URI:", process.env.MONGO_URI ? "Found" : "Not Found");

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI not found in .env file");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");

    const users = [
      {
        name: "Khyati chauhan",
        email: "khyati@gmail.com",
        password: await bcrypt.hash("123456", 10),
        phone: "9876543210",
        address: "Surendranagar",
        role: "user"
      },
      {
        name: "Kevin Patel",
        email: "kevin@gmail.com",
        password: await bcrypt.hash("123456", 10),
        phone: "9876543211",
        address: "Ahmedabad",
        role: "user"
      }
    ];

    await User.deleteMany({});
    await User.insertMany(users);

    console.log("Users Seeded Successfully");

  } catch (error) {
    console.log("Seeder Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

userSeeder();
