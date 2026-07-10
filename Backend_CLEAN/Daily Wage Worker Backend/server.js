require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");


const app = express();


app.use(cors());
app.use(express.json());


app.get("/",(req,res)=>{
    res.send("Backend Running Successfully");
});


const WorkerRoutes = require("./routes/workerRoutes");

const BookingRoutes = require("./routes/bookingRoutes");

const AuthRoutes = require("./routes/authRoutes");

const AttendanceRoutes = require("./routes/attendanceRoutes");

const WageRoutes = require("./routes/wageRoutes");

const PaymentRoutes = require("./routes/paymentRoutes");

const AdminRoutes = require("./routes/adminRoutes");

app.use("/api/Worker", WorkerRoutes);

app.use("/api/Booking", BookingRoutes);

app.use("/api/auth", AuthRoutes);

app.use("/api/attendance", AttendanceRoutes);

app.use("/api/wages", WageRoutes);

app.use("/api/payments", PaymentRoutes);

app.use("/api/admin", AdminRoutes);

mongoose.connect(process.env.MONGO_URI,{
    serverSelectionTimeoutMS:30000
})
.then(()=>{

console.log("MongoDB Connected Successfully");


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{
console.log("Server running on port",PORT);
});


})
.catch((err)=>{

console.log("MongoDB ERROR");
console.log(err.message);

});