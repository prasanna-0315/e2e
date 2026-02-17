const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const User = require('../models/User');

const seedDatabase = async () => {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/laksman-ecommerce', {
            serverSelectionTimeoutMS: 5000
        });
        console.log('Connected!\n');

        const userCount = await User.countDocuments();
        if (userCount > 0) {
            console.log(`Database already has ${userCount} users.`);
            await mongoose.connection.close();
            return;
        }

        const admin = await User.create({
            email: 'lakshman@gmail.com',
            phone: '9999999999',
            password: 'Lakshman@01',
            role: 'admin',
            isVerified: true
        });

        const customer = await User.create({
            email: 'customer@laksman.com',
            phone: '9876543210',
            password: 'Customer@123456',
            role: 'customer',
            isVerified: true
        });

        const artisan = await User.create({
            email: 'artisan@laksman.com',
            phone: '9876543211',
            password: 'Artisan@123456',
            role: 'artisan',
            isVerified: true
        });

        console.log('Seed users created:');
        console.log(`Admin: lakshman@gmail.com / Lakshman@01`);
        console.log(`Customer: customer@laksman.com / 9876543210`);
        console.log(`Artisan: artisan@laksman.com / 9876543211\n`);

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

seedDatabase();
