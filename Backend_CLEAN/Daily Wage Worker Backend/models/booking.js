const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

workerId:{

type:mongoose.Schema.Types.ObjectId,

ref:"Worker",

required:true

},

workerName:{

type:String,

required:true

},

customerName:{

type:String,

required:true

},

customerPhone:{

type:String,

required:true

},

bookingDate:{

type:Date,

default:Date.now

},

status:{

type:String,

default:"Pending"

}

});

module.exports = mongoose.model("Booking",bookingSchema);

