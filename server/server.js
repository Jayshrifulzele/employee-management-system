import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import employeeRoutes from "./routes/employees.js";
import addressRoutes from "./routes/addresses.js";
import countryRoutes from "./routes/countries.js"
import stateRoutes from "./routes/state.js"
import citieRoutes from "./routes/citie.js"
import authRoutes from "./routes/auth.js";
import meRoutes from "./routes/me.js";
import authMiddleware, { requireRole } from "./middleware/authMiddleware.js";
import cookieParser from "cookie-parser";
import helmet from "helmet";  // It sets HTTP security headers to help protect your backend against certain common web vulnerabilities.

dotenv.config();

const app = express();
app.use(helmet());

app.set("trust proxy", 1);

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// It is used to register middleware or connect routes to Express application
app.use("/api/employees", authMiddleware, requireRole("admin"), employeeRoutes);
app.use("/api/addresses", authMiddleware, requireRole("admin"), addressRoutes);
app.use("/api/countries", authMiddleware, requireRole("admin"), countryRoutes );
app.use("/api/states", authMiddleware, requireRole("admin"), stateRoutes );
app.use("/api/cities",  authMiddleware, requireRole("admin"), citieRoutes)
app.use("/api/me", authMiddleware, requireRole("employee"), meRoutes);
app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
  res.send("Employee Management Backend is running!");
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Backend start failed:", error.message);
  }
}

startServer();
