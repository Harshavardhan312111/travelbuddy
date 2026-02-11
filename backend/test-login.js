const mongoose = require('mongoose');
const User = require('./src/models/User');
require('dotenv').config();

const testLogin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/travelbuddy');
    console.log('Connected to MongoDB');

    // Find the users
    const harshaUser = await User.findOne({ email: 'harsha@gmail.com' });
    const vardhanUser = await User.findOne({ email: 'vardhan@gmail.com' });

    if (!harshaUser) {
      console.log('ERROR: harsha@gmail.com not found');
    } else {
      console.log('Found harsha@gmail.com user:');
      console.log('- Email:', harshaUser.email);
      console.log('- Name:', harshaUser.name);
      console.log('- Role:', harshaUser.role);
      console.log('- Password hash exists:', !!harshaUser.password);
      
      // Test password comparison
      const isPasswordValid = await harshaUser.comparePassword('123');
      console.log('- Password "123" is valid:', isPasswordValid);
    }

    if (!vardhanUser) {
      console.log('ERROR: vardhan@gmail.com not found');
    } else {
      console.log('Found vardhan@gmail.com user:');
      console.log('- Email:', vardhanUser.email);
      console.log('- Name:', vardhanUser.name);
      console.log('- Role:', vardhanUser.role);
      console.log('- Password hash exists:', !!vardhanUser.password);
      
      // Test password comparison
      const isPasswordValid = await vardhanUser.comparePassword('123');
      console.log('- Password "123" is valid:', isPasswordValid);
    }

    console.log('Test completed');
    process.exit(0);
  } catch (error) {
    console.error('Error testing login:', error);
    process.exit(1);
  }
};

testLogin();
