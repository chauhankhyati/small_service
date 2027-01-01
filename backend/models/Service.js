const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    providerId: {
        type: String,
        ref: "Provider",
        required: true
    },
    categoryId: {
        type: String,
        ref: "Category",
        required: true
    },
    serviceName: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    duration: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    }
});

const Service = mongoose.model("Service", serviceSchema);

module.exports = Service;