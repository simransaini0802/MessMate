const User = require('../models/User');

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update personal details
exports.updatePersonalDetails = async (req, res) => {
  try {
    const { dateOfBirth, gender, bloodGroup, nationality } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { dateOfBirth, gender, bloodGroup, nationality },
      { new: true }
    ).select('-password');
    res.json({ success: true, message: 'Personal details updated', user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update contact details
exports.updateContactDetails = async (req, res) => {
  try {
    const { phoneNumber, address, emergencyContact } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { phoneNumber, address, emergencyContact },
      { new: true }
    ).select('-password');
    res.json({ success: true, message: 'Contact details updated', user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update academic details
exports.updateAcademicDetails = async (req, res) => {
  try {
    const { rollNumber, branch, semester, collegeName } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { rollNumber, branch, semester, collegeName },
      { new: true }
    ).select('-password');
    res.json({ success: true, message: 'Academic details updated', user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update subscription plan
exports.updateSubscription = async (req, res) => {
  try {
    const { subscriptionPlan, subscriptionPrice } = req.body;
    
    // Validate subscription plan
    if (!['monthly', 'semester'].includes(subscriptionPlan)) {
      return res.status(400).json({ success: false, message: 'Invalid subscription plan' });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { subscriptionPlan, subscriptionPrice },
      { new: true }
    ).select('-password');
    
    res.json({ success: true, message: 'Subscription updated', user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Complete profile
exports.completeProfile = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { 
        profileCompleted: true,
        profileCompletionDate: new Date()
      },
      { new: true }
    ).select('-password');
    
    res.json({ success: true, message: 'Profile completed successfully', user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Check if profile is complete
exports.checkProfileCompletion = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Check which sections are completed
    const sections = {
      personalDetails: !!(user.dateOfBirth && user.gender && user.bloodGroup && user.nationality),
      contactDetails: !!(user.phoneNumber && user.address && user.emergencyContact),
      academicDetails: !!(user.rollNumber && user.branch && user.semester && user.collegeName),
      subscriptionPlan: !!user.subscriptionPlan,
    };

    const allComplete = Object.values(sections).every(v => v === true);

    res.json({
      success: true,
      profileCompleted: user.profileCompleted,
      sections,
      allComplete,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
