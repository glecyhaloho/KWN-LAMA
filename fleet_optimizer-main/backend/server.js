const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import koneksi database
require("./config/db");

const containerRoutes = require("./routes/containerRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Route utama
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Fleet Space Optimizer Backend is Running 🚛"
    });
});

// Route Container
app.use("/api/containers", containerRoutes);

// Port
const PORT = process.env.PORT || 3001;

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});