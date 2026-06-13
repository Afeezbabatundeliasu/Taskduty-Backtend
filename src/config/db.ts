import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const connectDB = async (): Promise<void> => {
  const mongoUri = process.env.MONGODB_URI;  // Changed from MONGODB_URI to MONGO_URI

  // Check if the environment variable is defined
  if (!mongoUri) {
    console.error(
      '❌ MONGO_URI is not defined in environment variables.\n' +
      'Please create a .env file in the project root with:\n' +
      'MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/dbname'
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  }
};

export default connectDB;