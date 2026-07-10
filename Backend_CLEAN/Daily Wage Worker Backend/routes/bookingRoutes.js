const express = require("express");

const router = express.Router();

const Booking = require("../models/booking");



// CREATE BOOKING

router.post("/", async (req, res) => {

    try {

        const booking = new Booking(req.body);

        const savedBooking = await booking.save();

        res.status(201).json(savedBooking);

    }

    catch (error) {

        res.status(500).json({

            error: error.message

        });

    }

});




// GET ALL BOOKINGS

router.get("/", async (req, res) => {

    try {

        const bookings = await Booking.find();

        res.json(bookings);

    }

    catch (error) {

        res.status(500).json({

            error: error.message

        });

    }

});

// UPDATE BOOKING STATUS

router.put("/:id", async (req, res) => {

    try {

        const updatedBooking = await Booking.findByIdAndUpdate(

            req.params.id,

            {
                status: req.body.status
            },

            {
                new: true
            }

        );

        res.json(updatedBooking);

    }

    catch (error) {

        res.status(500).json({

            error: error.message

        });

    }

});

module.exports = router;