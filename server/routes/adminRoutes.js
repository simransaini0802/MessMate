const express = require('express');
const adminController = require('../controllers/adminController');
const { adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/menu', adminMiddleware, adminController.createMenu);
router.post('/meal', adminMiddleware, adminController.createMeal);
router.get('/attendance', adminMiddleware, adminController.getAttendanceReport);
router.get('/waste-analytics', adminMiddleware, adminController.getWasteAnalytics);
router.get('/users', adminMiddleware, adminController.getAllUsers);
router.post('/mark-attendance/:bookingId', adminMiddleware, adminController.markAttendance);

module.exports = router;
