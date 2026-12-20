import connectDB from "../config/db.js";
import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv"; 

dotenv.config();
await connectDB();

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

const hashedPassword = await bcrypt.hash(password, 10);
await Admin.create({ email, password: hashedPassword });
console.log("Admin created successfully!");