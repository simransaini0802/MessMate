const Meal = require("../models/Meal");

const Booking = require("../models/Booking");



// GET ALL MEALS

const getMeals = async (
  req,
  res
) => {

  try {

    const meals = await Meal.find();

    res.json(meals);

  } catch (error) {

    res.status(500).json({
      message:error.message
    });
  }
};



// CREATE MEAL

const createMeal = async (
  req,
  res
) => {

  try {

    const meal = await Meal.create(
      req.body
    );

    res.status(201).json(meal);

  } catch (error) {

    res.status(500).json({
      message:error.message
    });
  }
};



const bookMeal = async (
  req,
  res
) => {

  try {

    const {
      userId,
      mealId
    } = req.body;

    // GENERATE QR TEXT

    const qrText =
    `USER:${userId}-MEAL:${mealId}`;

    // GENERATE QR IMAGE

    const qrCode =
    await QRCode.toDataURL(qrText);

    // SAVE BOOKING

    const booking =
    await Booking.create({

      user:userId,

      meal:mealId,

      qrCode

    });

    res.status(201).json({

      message:"Meal Booked",

      booking

    });

  } catch (error) {

    res.status(500).json({

      message:error.message

    });
  }
};

// GET BOOKINGS

const getBookings = async (
  req,
  res
) => {

  try {

    const bookings =
    await Booking.find({

      user:req.params.userId

    }).populate("meal");

    res.json(bookings);

  } catch (error) {

    res.status(500).json({

      message:error.message

    });
  }
};

module.exports = {

  getMeals,
  createMeal,
  bookMeal,
  getBookings

};