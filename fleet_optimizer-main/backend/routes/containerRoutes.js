const express = require("express");
const router = express.Router();

const containerController = require("../controllers/containerController");

// ===============================
// GET semua container
// ===============================
router.get("/", containerController.getAllContainers);

// ===============================
// POST tambah container
// ===============================
router.post("/", containerController.addContainer);

// ===============================
// DELETE container
// ===============================
router.delete("/:id", containerController.deleteContainer);

// ===============================
// UPDATE status tersedia
// ===============================
router.put("/:id", containerController.updateContainerAvailability);

module.exports = router;