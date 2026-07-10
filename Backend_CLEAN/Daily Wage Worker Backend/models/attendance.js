const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({

    worker: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Worker",
        required: true
    },

    date: {
        type: String,   // stored as "YYYY-MM-DD" for easy day-based lookups
        required: true
    },

    status: {
        type: String,
        enum: ["Present", "Absent", "Half Day"],
        required: true
    }

}, { timestamps: true });

// A worker can only have ONE attendance record per date.
// This lets us "upsert" (update if exists, insert if not) safely.
AttendanceSchema.index({ worker: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", AttendanceSchema);
