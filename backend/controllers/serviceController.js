
const Service = require("../models/Service");

// CREATE SERVICE
const createService = async (req, res) => {
    try {
        const service = await Service.create(req.body);

        res.status(201).json({
            success: true,
            message: "Service created successfully",
            data: service
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL SERVICES
const getAllServices = async (req, res) => {
    try {
        const services = await Service.find();

        res.status(200).json({
            success: true,
            count: services.length,
            data: services
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET SINGLE SERVICE
const getServiceById = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json({
            success: true,
            data: service
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET SERVICES BY PROVIDER
const getServicesByProvider = async (req, res) => {
    try {
        const services = await Service.find({
            providerId: req.params.providerId
        });

        res.status(200).json({
            success: true,
            count: services.length,
            data: services
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET SERVICES BY CATEGORY
const getServicesByCategory = async (req, res) => {
    try {
        const services = await Service.find({
            categoryId: req.params.categoryId
        });

        res.status(200).json({
            success: true,
            count: services.length,
            data: services
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE SERVICE
const updateService = async (req, res) => {
    try {
        const {
            serviceName,
            description,
            price,
            duration,
            categoryId,
            status
        } = req.body;

        const service = await Service.findByIdAndUpdate(
            req.params.id,
            {
                serviceName,
                description,
                price,
                duration,
                categoryId,
                status
            },
            { new: true, runValidators: true }
        );

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Service updated successfully",
            data: service
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE SERVICE
const deleteService = async (req, res) => {
    try {
        const service = await Service.findByIdAndDelete(req.params.id);

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Service deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createService,
    getAllServices,
    getServiceById,
    getServicesByProvider,
    getServicesByCategory,
    updateService,
    deleteService
};
