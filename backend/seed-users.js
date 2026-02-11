const mongoose = require('mongoose');
const User = require('./src/models/User');
require('dotenv').config();

// User data to be added
const users = [
  {
    name: 'Harsha',
    email: 'harsha@gmail.com',
    password: '123',
    role: 'traveler',
    budget: 1000,
    interests: [],
    travelStyle: []
  },
  {
    name: 'Vardhan',
    email: 'vardhan@gmail.com',
    password: '123',
    role: 'traveler',
    budget: 1000,
    interests: [],
    travelStyle: []
  }
];

const seedUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/travelbuddy');
    console.log('Connected to MongoDB');

    // Delete existing users with these emails (if any)
    await User.deleteMany({ 
      $or: [
        { email: 'harsha@gmail.com' },
        { email: 'vardhan@gmail.com' }
      ]
    });
    console.log('Removed existing test users');

    // Create new users
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      console.log(`Created user: ${userData.email}`);
    }

    console.log('Successfully seeded users');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();
