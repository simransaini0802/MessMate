const mongoose = require("mongoose");

const bookingSchema =
new mongoose.Schema({

  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  meal:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Meal"
  },

  qrCode:{
    type:String
  },

  status:{
    type:String,
    default:"Booked"
  },

  createdAt:{
    type:Date,
    default:Date.now
  }

});

module.exports =
mongoose.model(
  "Booking",
  bookingSchema
);