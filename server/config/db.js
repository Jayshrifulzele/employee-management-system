import mongoose from "mongoose";

async function connectDB() {
  try{
    const connection = await mongoose.connect(
      process.env.MONGO_URI     // reads MongoDB connection URL from the .env file
    );

    console.log(
      `MongoDB connected: ${connection.connection.host}`
    );
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
}

export default connectDB;

