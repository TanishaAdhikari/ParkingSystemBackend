import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); /* process.env.MONGO_URI
    reads mongodb://127.0.0.1:27017/smartParking from .env */
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error(error);
    process.exit(1); //stops the server if db connection fails
  }
};

export default connectDB;

/* All database connection stays here */