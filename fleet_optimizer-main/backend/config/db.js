const mysql = require("mysql2");

// Membuat koneksi ke database
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "fleet_optimizer"
});

// Cek koneksi
connection.connect((err) => {
    if (err) {
        console.error("❌ Gagal koneksi ke MySQL");
        console.error(err.message);
        return;
    }

    console.log("✅ Berhasil terkoneksi ke database fleet_optimizer");
});

module.exports = connection;