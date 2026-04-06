import app from './src/app.js';
import connectDB from './src/db/db.js';
import dotenv from 'dotenv';

console.log('Loading .env...');
dotenv.config();

console.log('Env vars loaded:', {
  JWT_SECRET: process.env.JWT_SECRET,
  MONGODB_URI: process.env.MONGODB_URI,
  IMAGEKIT_PUBLIC_KEY: process.env.IMAGEKIT_PUBLIC_KEY,
  IMAGEKIT_PRIVATE_KEY: process.env.IMAGEKIT_PRIVATE_KEY,
  IMAGEKIT_URL_ENDPOINT: process.env.IMAGEKIT_URL_ENDPOINT,
});

connectDB();

app.listen(3000, () => {
  console.log('Server is running on port 3000 ');
});
