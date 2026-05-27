const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { authMiddleware } = require('../middleware/authMiddleware');

// Middleware to verify user is authenticated
router.use(authMiddleware);

// Get user profile
router.get('/get', profileController.getProfile);

// Check profile completion status
router.get('/check-completion', profileController.checkProfileCompletion);

// Update personal details
router.put('/personal', profileController.updatePersonalDetails);

// Update contact details
router.put('/contact', profileController.updateContactDetails);

// Update academic details
router.put('/academic', profileController.updateAcademicDetails);

// Update subscription
router.put('/subscription', profileController.updateSubscription);

// Complete profile
router.put('/complete', profileController.completeProfile);

module.exports = router;
