const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({

  name:{
    type:String,
    required:true
  },

  description:{
    type:String
  },

  mealType:{
    type:String,
    enum:[
      "Breakfast",
      "Lunch",
      "Dinner"
    ]
  },

  seats:{
    type:Number,
    default:100
  },

  bookedSeats:{
    type:Number,
    default:0
  },

  date:{
    type:Date,
    required:true
  }

},{
  timestamps:true
});

module.exports = mongoose.model(
  "Meal",
  mealSchema
);
