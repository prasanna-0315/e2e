const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { sendOTP, verifyOTP } = require('../utils/twilioService');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

const registerUser = async (req, res) => {
    const { email, phone, password, role } = req.body;
    try {
        if (!email || !phone || !password || !role) {
            return res.status(400).json({ message: 'All fields required' });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ message: 'Invalid email' });
        }

        if (phone.length < 10) {
            return res.status(400).json({ message: 'Invalid phone' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'Password too short' });
        }

        if (['admin', 'superadmin'].includes(role)) {
            return res.status(400).json({ message: 'Invalid role' });
        }

        if (await User.findOne({ $or: [{ email }, { phone }] })) {
            return res.status(400).json({ message: 'Email or phone already exists' });
        }

        const user = await User.create({ email, phone, password, role, isVerified: true });

        res.status(201).json({
            _id: user._id,
            email: user.email,
            phone: user.phone,
            role: user.role,
            message: 'Registration successful'
        });
    } catch (error) {
        res.status(500).json({ message: 'Registration error' });
    }
};

const loginOtpInit = async (req, res) => {
    const { phone } = req.body;
    try {
        const user = await User.findOne({ phone });
        if (!user) return res.status(404).json({ message: 'User not found' });
        if (['admin', 'superadmin'].includes(user.role)) return res.status(400).json({ message: 'Use admin login' });

        await sendOTP(user.phone, user.email);
        res.json({ message: 'OTP sent', phone: user.phone });
    } catch (error) {
        res.status(500).json({ message: 'Error' });
    }
};

const loginOtpVerify = async (req, res) => {
    const { phone, otp } = req.body;
    try {
        if (!phone || !otp) return res.status(400).json({ message: 'Phone and OTP required' });

        const verification = await verifyOTP(phone, otp);
        
        if (verification.status !== 'approved') {
            return res.status(400).json({ message: verification.status === 'expired' ? 'OTP expired' : 'Invalid OTP' });
        }

        const user = await User.findOne({ phone });
        if (!user) return res.status(404).json({ message: 'User not found' });

        res.json({
            _id: user._id,
            email: user.email,
            phone: user.phone,
            role: user.role,
            token: generateToken(user._id),
            message: 'Login successful'
        });
    } catch (error) {
        res.status(500).json({ message: 'Error' });
    }
};

const adminLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

        const user = await User.findOne({ email });
        if (!user || !['admin', 'superadmin'].includes(user.role)) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        if (!(await user.matchPassword(password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        res.json({
            _id: user._id,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
            message: 'Login successful'
        });
    } catch (error) {
        res.status(500).json({ message: 'Error' });
    }
};

const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        res.json({
            _id: user._id,
            email: user.email,
            phone: user.phone,
            role: user.role,
            isVerified: user.isVerified
        });
    } catch (error) {
        res.status(500).json({ message: 'Error' });
    }
};

module.exports = {
    registerUser,
    loginOtpInit,
    loginOtpVerify,
    adminLogin,
    getUserProfile
};
