const mongoose = require("mongoose");

const providerSchema = new mongoose.Schema({
    _id: String,
    userId: {
        type: String,
        ref: "User",
        required: true
    },
    name: String,
    email: String,
    phone: String,
    address: String,
    experience: String,
    description: String,
    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    }
});

const Provider = mongoose.model("Provider", providerSchema);

module.exports = Provider;