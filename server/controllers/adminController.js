const Menu = require('../models/Menu');
const Meal = require('../models/Meal');
const Booking = require('../models/Booking');
const User = require('../models/User');

exports.createMenu = async (req, res) => {
  try {
    const { day, breakfast, lunch, dinner } = req.body;

    const existingMenu = await Menu.findOne({ day });
    if (existingMenu) {
      existingMenu.breakfast = breakfast;
      existingMenu.lunch = lunch;
      existingMenu.dinner = dinner;
      existingMenu.updatedAt = new Date();
      await existingMenu.save();
      return res.json({ message: 'Menu updated', menu: existingMenu });
    }

    const menu = await Menu.create({ day, breakfast, lunch, dinner });
    res.status(201).json({ message: 'Menu created', menu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createMeal = async (req, res) => {
  try {
    const { mealType, date, menu, availableSeats } = req.body;
    const meal = await Meal.create({ mealType, date, menu, availableSeats });
    res.status(201).json({ message: 'Meal created', meal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAttendanceReport = async (req, res) => {
  try {
    const { date } = req.query;
    const query = date ? { attendanceDate: new Date(date) } : {};
    const attendanceData = await Booking.find({
      ...query,
      status: 'attended',
    })
      .populate('user', 'name email')
      .populate('meal', 'mealType date');

    res.json(attendanceData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getWasteAnalytics = async (req, res) => {
  try {
    const meals = await Meal.find();
    const bookings = await Booking.find({ status: 'booked' });

    const analytics = meals.map((meal) => ({
      mealId: meal._id,
      mealType: meal.mealType,
      date: meal.date,
      availableSeats: meal.availableSeats,
      bookedSeats: meal.bookedSeats,
      emptySeats: meal.availableSeats - meal.bookedSeats,
      utilizationRate: ((meal.bookedSeats / meal.availableSeats) * 100).toFixed(2) + '%',
    }));

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.markAttendance = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status = 'attended';
    booking.attendanceDate = new Date();
    await booking.save();

    res.json({ message: 'Attendance marked', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
