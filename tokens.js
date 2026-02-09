        // CREATE TOKEN WITH TIME SLOT
router.post("/", async (req, res) => {
            try {
                const { patient_name, doctorId, phone, problem, slot_time } = req.body;

                if (!patient_name || !doctorId || !slot_time) {
                    return res.status(400).json({ 
                        message: "patient_name, doctorId and slot_time are required" 
                    });
                }

                const sql = `
                    INSERT INTO tokens (patient_name, doctorId, phone, problem, slot_time)
                    VALUES (?, ?, ?, ?, ?)`;

                const result = await query(sql, [
                    patient_name,
                    doctorId,
                    phone || null,
                    problem || null,
                    slot_time
                ]);

                res.status(201).json({
                    message: "Token with time slot created",
                    tokenNumber: result.insertId,
                    slot_time,
                    status: "WAITING"
                });

            } catch (error) {
                console.error("Create Token Error:", error);
                res.status(500).json({ message: "Internal server error" });
            }
        });

        //display all tokens in dashboard for receptionists
router.get("/", async (req, res) => {
            try {
                const sql = `
                    SELECT t.tokenNumber, t.patient_name, t.phone, t.problem, t.status, t.slot_time,
                        d.doctor_name, d.specialization
                    FROM tokens t
                    JOIN doctors d ON t.doctorId = d.ID
                    ORDER BY t.slot_time ASC
                `;

                const tokens = await query(sql);
                res.json(tokens);

            } catch (error) {
                console.error("FETCH TOKENS ERROR", error);
                res.status(500).json({ message: "Internal server error" });
            }
        });


        // cancle tokenwith token number
router.put("/cancel/:tokenNumber", async (req, res) => {
            try {
                const { tokenNumber } = req.params;

                const sql = `
                    UPDATE tokens
                    SET status = 'CANCELLED'
                    WHERE tokenNumber = ? AND status = 'WAITING'
                `;

                const result = await query(sql, [tokenNumber]);

                if (result.affectedRows === 0) {
                    return res.status(400).json({ message: "Only WAITING tokens can be cancelled or token not found" });
                }

                res.json({ message: "Token cancelled successfully" });

            } catch (error) {
                console.error("Cancel Token Error", error);
                res.status(500).json({ message: "Internal server error" });
            }
        });

// search token by token number
router.get("/search/token/:tokenNumber", async (req, res) => {
    try {
        const { tokenNumber } = req.params;

        const sql = `
            SELECT t.tokenNumber, t.patient_name, t.problem, t.status, t.created_at,
                   d.doctor_name, d.specialization
            FROM tokens t
            JOIN doctors d ON t.doctorId = d.ID
            WHERE t.tokenNumber = ?
        `;

        const tokens = await query(sql, [tokenNumber]);

        if (tokens.length === 0) {
            return res.status(404).json({ message: "Token not found" });
        }

        res.json(tokens[0]);

    } catch (error) {
        console.error("Search Token Error", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// search token by patient name
router.get("/search/patient/:patient_name", async (req, res) => {
    try {
        const { patient_name } = req.params;

        const sql = `
            SELECT t.tokenNumber, t.patient_name, t.problem, t.status, t.created_at,
                   d.doctor_name, d.specialization
            FROM tokens t
            JOIN doctors d ON t.doctorId = d.ID
            WHERE t.patient_name LIKE ?
        `;

        const tokens = await query(sql, [`%${patient_name}%`]);

        if (tokens.length === 0) {
            return res.status(404).json({ message: "No tokens found for this patient name" });
        }

        res.json(tokens);

    } catch (error) {
        console.error("Search Token By Patient Name Error", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = router;