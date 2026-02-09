const express = require('express');
const router = express.Router();
const db = require('../db');


const query = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.query(sql, params, (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
};


router.get('/type/:specialization', async (req, res) => {
    try {
        const { specialization } = req.params;

        const sql = `
            SELECT ID, doctor_name, specialization, available
            FROM doctors
            WHERE specialization = ?
        `;

        const doctors = await query(sql, [specialization]);

        if (doctors.length === 0) {
            return res.status(404).json({ message: "No doctors found for this specialization" });
        }

        res.json(doctors);

    } catch (error) {
        console.error("Fetch Doctors By Specialization Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = router;
