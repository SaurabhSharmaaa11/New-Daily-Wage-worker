const express = require("express");
const router = express.Router();

const Worker = require("../models/worker");
const Attendance = require("../models/attendance");
const Payment = require("../models/payment");


// ===============================
// GET PLATFORM-WIDE DASHBOARD STATS
// ===============================

router.get("/stats", async (req, res) => {

    try {

        const workers = await Worker.find();
        const totalWorkers = workers.length;

        const today = new Date().toISOString().split("T")[0];   // "YYYY-MM-DD"

        const presentToday = await Attendance.countDocuments({
            date: today,
            status: "Present"
        });

        const halfDayToday = await Attendance.countDocuments({
            date: today,
            status: "Half Day"
        });

        const absentToday = await Attendance.countDocuments({
            date: today,
            status: "Absent"
        });

        // Build a quick lookup: workerId -> daily wage
        const wageMap = {};
        workers.forEach(w => {
            wageMap[w._id.toString()] = w.wage;
        });

        // Sum total wage EARNED by every worker across all attendance history
        const allAttendance = await Attendance.find();

        let totalWageEarned = 0;

        allAttendance.forEach(record => {
            const dailyWage = wageMap[record.worker.toString()] || 0;

            if (record.status === "Present") {
                totalWageEarned += dailyWage;
            }
            else if (record.status === "Half Day") {
                totalWageEarned += dailyWage / 2;
            }
        });

        // Sum total PAID across everyone
        const allPayments = await Payment.find();
        const totalPaid = allPayments.reduce((sum, p) => sum + p.amountPaid, 0);

        const totalWageDue = totalWageEarned - totalPaid;

        // ---- Per-worker breakdown table ----
        const workerBreakdown = workers.map(worker => {

            const workerAttendance = allAttendance.filter(
                a => a.worker.toString() === worker._id.toString()
            );

            const presentDays = workerAttendance.filter(a => a.status === "Present").length;
            const halfDays = workerAttendance.filter(a => a.status === "Half Day").length;

            const workerWage = (presentDays * worker.wage) + (halfDays * worker.wage / 2);

            const workerPaid = allPayments
                .filter(p => p.worker.toString() === worker._id.toString())
                .reduce((sum, p) => sum + p.amountPaid, 0);

            return {
                workerId: worker._id,
                name: worker.name,
                workType: worker.workType,
                dailyWage: worker.wage,
                presentDays,
                halfDays,
                totalWage: workerWage,
                totalPaid: workerPaid,
                pending: workerWage - workerPaid
            };
        });

        res.json({
            totalWorkers,
            presentToday,
            halfDayToday,
            absentToday,
            totalWageDue,
            totalPaid,
            workers: workerBreakdown
        });

    }
    catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


module.exports = router;
