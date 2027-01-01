
const mongoose = require("mongoose");

const providerSchema = new mongoose.Schema(
  {
    _id: {
      type: String
    },
    userId: {
      type: String,
      ref: "User",
      required: true
    },
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    phone: String,
    category: String,
    address: String,
    experience: String,
    description: String,
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

const Provider = mongoose.model("Provider", providerSchema);

module.exports = Provider;
