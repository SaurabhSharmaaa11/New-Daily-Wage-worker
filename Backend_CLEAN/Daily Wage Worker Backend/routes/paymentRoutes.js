const express = require("express");
const router = express.Router();

const Payment = require("../models/payment");


// ===============================
// RECORD A PAYMENT (POST)
// Body: { worker: "<workerId>", amountPaid: 5000, paymentDate: "2026-07-06" }
// ===============================

router.post("/", async (req, res) => {

    try {

        const { worker, amountPaid, paymentDate } = req.body;

        if (!worker || !amountPaid || !paymentDate) {
            return res.status(400).json({
                message: "worker, amountPaid and paymentDate are all required"
            });
        }

        const payment = new Payment({ worker, amountPaid, paymentDate });
        const savedPayment = await payment.save();

        res.status(201).json(savedPayment);

    }
    catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


// ===============================
// GET ONE WORKER'S PAYMENT HISTORY
// ===============================

router.get("/worker/:id", async (req, res) => {

    try {

        const payments = await Payment.find({ worker: req.params.id }).sort({ paymentDate: -1 });

        res.json(payments);

    }
    catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


// ===============================
// GET ALL PAYMENTS (for admin/reports)
// ===============================

router.get("/", async (req, res) => {

    try {

        const payments = await Payment.find().populate("worker", "name workType");

        res.json(payments);

    }
    catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


module.exports = router;
