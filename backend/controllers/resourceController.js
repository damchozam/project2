const resourceModel = require('../models/resourceModel');

// Get all resources
const getAllResources = (req, res) => {

    try {

        const resources =
            resourceModel.getAllResources();

        res.json({
            success: true,
            data: resources
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get one resource
const getResourceById = (req, res) => {

    try {

        const resource =
            resourceModel.getResourceById(req.params.id);

        if (!resource) {

            return res.status(404).json({
                success: false,
                message: 'Resource not found'
            });

        }

        res.json({
            success: true,
            data: resource
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Create resource
const createResource = (req, res) => {

    try {

        const {
            title,
            description,
            category,
            file_url,
            uploaded_by,
            subject,
            file_name
        } = req.body;

        const result =
            resourceModel.createResource(
                title,
                description,
                category,
                file_url,
                uploaded_by,
                subject,
                file_name
            );

        res.status(201).json({
            success: true,
            data: {
                id: result.lastInsertRowid
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Update resource
const updateResource = (req, res) => {

    try {

        const {
            title,
            description,
            category,
            file_url,
            is_favorite
        } = req.body;

        resourceModel.updateResource(
            req.params.id,
            title,
            description,
            category,
            file_url,
            is_favorite
        );

        res.json({
            success: true,
            message: 'Resource updated'
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Delete resource
const deleteResource = (req, res) => {

    try {

        resourceModel.deleteResource(req.params.id);

        res.json({
            success: true,
            message: 'Resource deleted'
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    getAllResources,
    getResourceById,
    createResource,
    updateResource,
    deleteResource
};