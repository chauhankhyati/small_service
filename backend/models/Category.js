const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    categoryName: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    }
});

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;