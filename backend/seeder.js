import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import TourGuide from './models/TourGuide.js';
import Booking from './models/Booking.js';
import Review from './models/Review.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await TourGuide.deleteMany();
    await Booking.deleteMany();
    await Review.deleteMany();

    console.log('Database cleared.');

    // 1. Create Users
    const adminUser = await User.create({
      username: 'admin',
      fullName: 'System Admin',
      email: 'admin@explorenow.com',
      password: 'admin123', // Will be hashed automatically by pre-save hook
      role: 'admin'
    });

    const regularUser = await User.create({
      username: 'john',
      fullName: 'John Doe',
      email: 'john@explorenow.com',
      password: 'john123', // Will be hashed automatically by pre-save hook
      role: 'user'
    });

    console.log('Users seeded.');

    // 2. Create Tour Guides
    const guides = await TourGuide.insertMany([
      {
        fullname: 'Priyantha Silva',
        email: 'priyantha@explorenow.com',
        gender: 'Male',
        specialization: 'Wildlife',
        dateofbirth: '1984-06-15'
      },
      {
        fullname: 'Anusha De Silva',
        email: 'anusha@explorenow.com',
        gender: 'Female',
        specialization: 'Culture',
        dateofbirth: '1990-11-22'
      },
      {
        fullname: 'Nimal Perera',
        email: 'nimal@explorenow.com',
        gender: 'Male',
        specialization: 'Trekking',
        dateofbirth: '1979-03-05'
      }
    ]);

    console.log('Tour guides seeded.');

    // 3. Create Bookings
    await Booking.create({
      destination: 'Sigiriya',
      language: 'English',
      date: '2026-08-15',
      time: '08:30',
      user: regularUser._id
    });

    console.log('Bookings seeded.');

    // 4. Create Reviews
    await Review.insertMany([
      {
        answer1: 'Very detailed and historically rich explanations at Sigiriya.',
        answer2: 'Anusha was incredibly friendly, arrived 15 minutes early, and guided us with care.',
        answer3: 'Transport was comfortable in a new air-conditioned SUV.',
        destination: 'Sigiriya',
        suggestions: 'Highly recommend hiring Anusha for families!',
        user: regularUser._id
      },
      {
        answer1: 'Incredible guide who showed us hidden spots at Ella Rock.',
        answer2: 'Nimal was energetic, patient, and set a perfect pace for the hike.',
        answer3: 'Train booking support was helpful, although train itself was crowded.',
        destination: 'Ella',
        suggestions: 'Prepare good hiking shoes for Ella Rock!',
        user: regularUser._id
      }
    ]);

    console.log('Reviews seeded.');
    console.log('Database Seeding Completed Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedData();
