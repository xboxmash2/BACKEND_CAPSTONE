import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './src/models/User.js';
import Course from './src/models/Course.js';

const requiredEnv = [
  'MONGO_URI',
  'SEED_ADMIN_EMAIL',
  'SEED_ADMIN_PASSWORD',
  'SEED_INSTRUCTOR_EMAIL',
  'SEED_INSTRUCTOR_PASSWORD',
];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);
if (missingEnv.length) {
  throw new Error(`Missing required environment variables: ${missingEnv.join(', ')}`);
}

await mongoose.connect(process.env.MONGO_URI);

let admin = await User.findOne({ email: process.env.SEED_ADMIN_EMAIL });
if (!admin) {
  admin = await User.create({
    name: 'EduNexus Admin',
    email: process.env.SEED_ADMIN_EMAIL,
    passwordHash: await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD, 12),
    role: 'admin',
  });
}

let instructor = await User.findOne({ email: process.env.SEED_INSTRUCTOR_EMAIL });
if (!instructor) {
  instructor = await User.create({
    name: 'Demo Instructor',
    email: process.env.SEED_INSTRUCTOR_EMAIL,
    passwordHash: await bcrypt.hash(process.env.SEED_INSTRUCTOR_PASSWORD, 12),
    role: 'instructor',
  });
}

const exists = await Course.countDocuments();
if (!exists) {
  await Course.create([
    {
      title: 'Modern JavaScript Foundations',
      description: 'Build a strong foundation in modern JavaScript, from core syntax to asynchronous programming and practical browser projects.',
      category: 'Development',
      level: 'Beginner',
      instructorId: instructor._id,
      status: 'published',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900',
    },
    {
      title: 'Data Thinking for Everyone',
      description: 'Learn how to ask better questions, understand datasets and communicate insights with clarity.',
      category: 'Data Science',
      level: 'Beginner',
      instructorId: instructor._id,
      status: 'published',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900',
    },
  ]);
}

console.log('Seed complete.');
await mongoose.disconnect();
