const containerModel = require("../models/containerModel");

// GET semua container
const getAllContainers = (req, res) => {
    containerModel.getAllContainers((err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Gagal mengambil data container.",
                error: err.message
            });
        }

        res.status(200).json({
            success: true,
            total: results.length,
            data: results
        });
    });
};

// POST tambah container
const addContainer = (req, res) => {
    const data = req.body;

    containerModel.addContainer(data, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Gagal menambahkan container.",
                error: err.message
            });
        }

        res.status(201).json({
            success: true,
            message: "Container berhasil ditambahkan."
        });
    });
};

// DELETE container
const deleteContainer = (req, res) => {
    const id = req.params.id;

    containerModel.deleteContainer(id, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Gagal menghapus container.",
                error: err.message
            });
        }

        res.json({
            success: true,
            message: "Container berhasil dihapus."
        });
    });
};

// UPDATE status tersedia
const updateContainerAvailability = (req, res) => {
    const id = req.params.id;
    const { tersedia } = req.body;

    containerModel.updateContainerAvailability(id, tersedia, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Gagal mengubah status container.",
                error: err.message
            });
        }

        res.json({
            success: true,
            message: "Status container berhasil diubah."
        });
    });
};

module.exports = {
    getAllContainers,
    addContainer,
    deleteContainer,
    updateContainerAvailability
};