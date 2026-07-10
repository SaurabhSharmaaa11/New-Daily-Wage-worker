const express = require("express");
const router = express.Router();

const Attendance = require("../models/attendance");
const Worker = require("../models/worker");
const Payment = require("../models/payment");


// ===============================
// GET WAGE SUMMARY FOR ONE WORKER
// Present day = full daily wage
// Half Day    = half daily wage
// Absent      = 0
// Also returns totalPaid and pendingAmount using the Payment records.
// ===============================

router.get("/:workerId", async (req, res) => {

    try {

        const worker = await Worker.findById(req.params.workerId);

        if (!worker) {
            return res.status(404).json({ message: "Worker not found" });
        }

        const records = await Attendance.find({ worker: req.params.workerId });

        const presentDays = records.filter(r => r.status === "Present").length;
        const halfDays = records.filter(r => r.status === "Half Day").length;
        const absentDays = records.filter(r => r.status === "Absent").length;

        const totalWage = (presentDays * worker.wage) + (halfDays * worker.wage / 2);

        const payments = await Payment.find({ worker: req.params.workerId });
        const totalPaid = payments.reduce((sum, p) => sum + p.amountPaid, 0);

        const pendingAmount = totalWage - totalPaid;

        res.json({
            workerId: worker._id,
            workerName: worker.name,
            dailyWage: worker.wage,
            presentDays,
            halfDays,
            absentDays,
            totalWage,
            totalPaid,
            pendingAmount
        });

    }
    catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


module.exports = router;
