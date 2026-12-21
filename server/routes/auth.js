import express from "express";
import Admin from "../models/Admin.js";
import Employee from "../models/Employee.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";  // Authentication tokens create or verify 
import { rateLimit } from "express-rate-limit"; //Login attempts limit create

const router = express.Router();

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "strict",
  path: "/api/auth",
};

const loginLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true, // only wrong login count 
  message: { message: "Too many login attempts. Try again later." }
});

// Login
router.post("/login", loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 1.first find in admin
    let user = await Admin.findOne({ email });
    let role = "admin";

    // 2. if not Admin match then find in employee
    if (!user || !(await bcrypt.compare(password, user.password))) {
      user = await Employee.findOne({
        email: email.trim(),
        password: { $exists: true },
        status: { $ne: "Inactive" },
      }).select("+password");
      role = "employee";

      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
    }

    // 3. Token ke andar id ke saath role bhi
     if (role !== req.body.role) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    
    // create token
    const token = jwt.sign(
      { id: user._id, role },
      process.env.JWT_SECRET,
      { expiresIn: "30s" }
    );

    const refreshToken = jwt.sign(
      { id: user._id, role },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "7d" }
    );

   res.cookie("refreshToken", refreshToken, {
  ...cookieOptions,
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

    res.json({ message: "Login successful", token, role });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Refresh token
router.post("/refresh", async (req, res) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({ message: "Refresh token missing" });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    // User still exist?
    let exists = null;
    if (decoded.role === "admin") {
      exists = await Admin.exists({ _id: decoded.id });
    } else if (decoded.role === "employee") {
     exists = await Employee.exists({ _id: decoded.id });
    }

    if (!exists) {
      return res.status(401).json({ message: "Session expired. Login again." });
    }

    const token = jwt.sign(
      { id: decoded.id, role: decoded.role },
      process.env.JWT_SECRET,
      { expiresIn: "30s" }
    );

    res.json({ token });

  } catch {
    res.status(401).json({ message: "Session expired. Login again." });
  }
});

// Logout
router.post("/logout", (req, res) => {
  res.clearCookie("refreshToken", cookieOptions);

  res.json({ message: "Logout successful" });
});

export default router;