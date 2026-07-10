const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({

    worker: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Worker",
        required: true
    },

    amountPaid: {
        type: Number,
        required: true
    },

    paymentDate: {
        type: String,   // "YYYY-MM-DD"
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Payment", PaymentSchema);
