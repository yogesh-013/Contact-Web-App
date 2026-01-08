
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function connectToDatabase() {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGO_URL}`
    );
    console.log(
      `MONGODB Connected!! DB Host : ${connectionInstance?.connection.host}`
    );
  } catch (err) {
    console.log(process.env.MONGO_URL + " <- MONGO URL"); ; 
    console.log("MONGODB CONNECTION FAILED :: ", err);
    process.exit(1);
  }
}
export default connectToDatabase;