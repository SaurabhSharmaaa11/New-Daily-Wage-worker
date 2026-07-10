const express = require("express");
const router = express.Router();

const Attendance = require("../models/attendance");


// ===============================
// MARK / UPDATE ATTENDANCE (POST)
// Body: { worker: "<workerId>", date: "2026-07-06", status: "Present" }
// If a record for this worker+date already exists, it gets updated
// instead of creating a duplicate (upsert).
// ===============================

router.post("/", async (req, res) => {

    try {

        const { worker, date, status } = req.body;

        if (!worker || !date || !status) {
            return res.status(400).json({
                message: "worker, date and status are all required"
            });
        }

        const record = await Attendance.findOneAndUpdate(
            { worker, date },
            { worker, date, status },
            { returnDocument: "after", upsert: true }
        );

        res.status(200).json(record);

    }
    catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


// ===============================
// GET ALL ATTENDANCE RECORDS (optionally filter by ?date=YYYY-MM-DD)
// ===============================

router.get("/", async (req, res) => {

    try {

        const filter = {};

        if (req.query.date) {
            filter.date = req.query.date;
        }

        const records = await Attendance.find(filter).populate("worker", "name workType wage");

        res.json(records);

    }
    catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


// ===============================
// GET ONE WORKER'S FULL ATTENDANCE HISTORY
// ===============================

router.get("/worker/:id", async (req, res) => {

    try {

        const records = await Attendance.find({ worker: req.params.id }).sort({ date: -1 });

        res.json(records);

    }
    catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


module.exports = router;
