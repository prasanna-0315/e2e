const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const resetDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/laksman-ecommerce', {
            serverSelectionTimeoutMS: 5000
        });

        const db = mongoose.connection.db;
        const collections = await db.listCollections().toArray();

        console.log(`Resetting database (${collections.length} collections)...`);
        for (const col of collections) {
            await db.dropCollection(col.name);
        }

        console.log('Database reset complete. Run: node scripts/seedDatabase.js');
        await mongoose.connection.close();
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

resetDatabase();
