
const Provider = require("../models/Provider");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// REGISTER PROVIDER
const registerProvider = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      category,
      serviceCategory,
      address,
      experience,
      password
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      phone,
      address,
      role: "provider"
    });

    try {
      const provider = await Provider.create({
        _id: user._id.toString(),
        userId: user._id.toString(),
        name: user.name,
        email: normalizedEmail,
        phone,
        category: category || serviceCategory,
        address,
        experience,
        status: "pending"
      });

      return res.status(201).json({
        success: true,
        message: "Provider registration successful. Waiting for admin approval.",
        data: {
          id: provider._id,
          name: provider.name,
          email: provider.email,
          role: user.role,
          status: provider.status
        }
      });

    } catch (providerError) {
      await User.findByIdAndDelete(user._id);
      throw providerError;
    }

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL PROVIDERS
const getAllProviders = async (req, res) => {
  try {
    const providers = await Provider.find();

    return res.status(200).json({
      success: true,
      count: providers.length,
      data: providers
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET SINGLE PROVIDER
const getProviderById = async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: provider
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE PROVIDER
const updateProvider = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      address,
      category,
      experience,
      description
    } = req.body;

    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        phone,
        address,
        category,
        experience,
        description
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Provider updated successfully",
      data: provider
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE PROVIDER
const deleteProvider = async (req, res) => {
  try {
    const provider = await Provider.findByIdAndDelete(req.params.id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found"
      });
    }

    await User.findByIdAndDelete(provider.userId);

    return res.status(200).json({
      success: true,
      message: "Provider deleted successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  registerProvider,
  getAllProviders,
  getProviderById,
  updateProvider,
  deleteProvider
};
