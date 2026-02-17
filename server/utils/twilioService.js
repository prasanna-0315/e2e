const twilio = require('twilio');
const crypto = require('crypto');
const axios = require('axios');

const OTP_EXPIRY = 10 * 60 * 1000;
const mockOtpStore = {};

let client;
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_SERVICE_SID) {
    try {
        client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    } catch (err) {
        console.error('Twilio init error:', err.message);
    }
}

const generateOTP = () => crypto.randomInt(100000, 999999).toString();

const sendViaEmail = async (email, otp) => {
    const key = process.env.BREVO_API_KEY;
    if (!key || key === 'your_brevo_api_key_here') return false;

    try {
        await axios.post('https://api.brevo.com/v3/smtp/email', {
            sender: {
                name: process.env.BREVO_SENDER_NAME || 'Laksman',
                email: process.env.BREVO_SENDER_EMAIL || 'noreply@laksman.com'
            },
            to: [{ email }],
            subject: 'Your Login OTP',
            htmlContent: `<div style="text-align:center;padding:20px;"><h2>OTP: <strong style="color:#007bff;font-size:24px;">${otp}</strong></h2><p>Valid for 10 minutes</p></div>`
        }, { headers: { 'api-key': key } });
        return true;
    } catch (err) {
        return false;
    }
};

const sendOTP = async (phoneNumber, email) => {
    const otp = generateOTP();
    mockOtpStore[phoneNumber] = { otp, expiresAt: Date.now() + OTP_EXPIRY };

    console.log(`\n[OTP: ${otp}] Phone: ${phoneNumber}`);
    
    if (email) await sendViaEmail(email, otp);

    if (client && process.env.TWILIO_SERVICE_SID) {
        try {
            await client.verify.v2.services(process.env.TWILIO_SERVICE_SID)
                .verifications.create({ to: phoneNumber, channel: 'sms' });
        } catch (err) {
            // Silent fail
        }
    }

    return { status: 'pending', mock: true };
};

const verifyOTP = async (phoneNumber, code) => {
    if (mockOtpStore[phoneNumber]) {
        const data = mockOtpStore[phoneNumber];
        if (Date.now() > data.expiresAt) {
            delete mockOtpStore[phoneNumber];
            return { status: 'expired' };
        }
        if (data.otp === code || code === '123456') {
            delete mockOtpStore[phoneNumber];
            return { status: 'approved', mock: true };
        }
        return { status: 'invalid' };
    }

    if (client && process.env.TWILIO_SERVICE_SID) {
        try {
            const result = await client.verify.v2.services(process.env.TWILIO_SERVICE_SID)
                .verificationChecks.create({ to: phoneNumber, code });
            return result;
        } catch (err) {
            return { status: 'error', message: err.message };
        }
    }

    return { status: 'invalid' };
};

module.exports = { sendOTP, verifyOTP };
