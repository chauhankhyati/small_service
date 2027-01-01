
const Provider = require("../models/Provider");

// GET ALL PROVIDERS
const getAllProviders = async (req, res) => {
    try {
        const providers = await Provider.find();

        res.status(200).json({
            success: true,
            count: providers.length,
            data: providers
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET SINGLE PROVIDER
const getProviderById = async (req, res) => {
    try {
        const provider = await Provider.findById(req.params.id);

        if (!provider) {
            return res.status(404).json({
                message: "Provider not found"
            });
        }

        res.status(200).json({
            success: true,
            data: provider
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE PROVIDER
const updateProvider = async (req, res) => {
    try {
        const {
            name, email, phone, address,
            experience, description
        } = req.body;

        const provider = await Provider.findByIdAndUpdate(
            req.params.id,
            {
                name,
                email,
                phone,
                address,
                experience,
                description
            },
            { new: true, runValidators: true }
        );

        if (!provider) {
            return res.status(404).json({
                message: "Provider not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Provider updated successfully",
            data: provider
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE PROVIDER
const deleteProvider = async (req, res) => {
    try {
        const provider = await Provider.findByIdAndDelete(req.params.id);

        if (!provider) {
            return res.status(404).json({
                message: "Provider not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Provider deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllProviders,
    getProviderById,
    updateProvider,
    deleteProvider
};
