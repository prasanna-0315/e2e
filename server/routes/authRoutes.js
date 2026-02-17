const express = require('express');
const router = express.Router();
const { registerUser, loginOtpInit, loginOtpVerify, adminLogin, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', registerUser);
router.post('/login-otp-init', loginOtpInit);
router.post('/login-otp-verify', loginOtpVerify);
router.post('/admin-login', adminLogin);
router.get('/profile', protect, getUserProfile);

module.exports = router;
