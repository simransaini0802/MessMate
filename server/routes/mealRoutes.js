const express = require("express");

const router = express.Router();

const {

  getMeals,
  createMeal,
  bookMeal,
  getBookings

} = require("../controllers/mealController");

router.get("/", getMeals);

router.post("/create", createMeal);

router.post("/book", bookMeal);

router.get("/bookings/:userId", getBookings);

module.exports = router;
