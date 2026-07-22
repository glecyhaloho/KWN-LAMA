const db = require("../config/db");

// ===============================
// GET semua container
// ===============================
const getAllContainers = (callback) => {

    const sql = `
        SELECT
            id,
            container_name AS nama,
            length_cm AS length,
            width_cm AS width,
            height_cm AS height,
            max_weight_kg AS max_weight,
            cost_per_route AS biaya,
            is_available AS tersedia
        FROM containers
        ORDER BY id ASC
    `;

    db.query(sql, callback);
};

// ===============================
// POST tambah container
// ===============================
const addContainer = (data, callback) => {

    const sql = `
        INSERT INTO containers
        (
            container_name,
            length_cm,
            width_cm,
            height_cm,
            max_weight_kg,
            cost_per_route,
            is_available
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            data.nama,
            data.length,
            data.width,
            data.height,
            data.max_weight,
            data.biaya,
            data.tersedia ?? 1
        ],
        callback
    );
};

// ===============================
// DELETE container
// ===============================
const deleteContainer = (id, callback) => {

    const sql = `
        DELETE FROM containers
        WHERE id = ?
    `;

    db.query(sql, [id], callback);
};

// ===============================
// UPDATE status tersedia
// ===============================
const updateContainerAvailability = (id, tersedia, callback) => {

    const sql = `
        UPDATE containers
        SET is_available = ?
        WHERE id = ?
    `;

    db.query(sql, [tersedia, id], callback);
};

module.exports = {
    getAllContainers,
    addContainer,
    deleteContainer,
    updateContainerAvailability
};