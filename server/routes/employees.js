import express from "express";
import mongoose from "mongoose";
import Employee from "../models/Employee.js";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";

const router = express.Router();

async function emailExists(email, id = null) {  
  if (!email) return false;
  email = email.trim();

  const employee = await Employee.exists(
    id ? { email, _id: { $ne: id } } : { email }
  );
  const admin = await Admin.exists({ email });

  return Boolean(employee || admin);
}

// Dashboard Statistics
router.get("/stats", async (req, res) => {
  try {
    const [
      totalEmployees,
      salaryStats,
      departments,
      departmentStats,
      cityStats
    ] = await Promise.all([

      Employee.countDocuments(),

      // Salary statistics
      Employee.aggregate([
        {
          $group: {
            _id: null,
            totalSalary: { $sum: "$salary" },
            averageSalary: { $avg: "$salary" }
          }
        }
      ]),


      // Unique departments
      Employee.aggregate([
        {
          $match: {
            department: { $nin: ["", null] }
          }
        },
        {
          $group: {
            _id: "$department"
          }
        }
      ]),

      // Employees in each department
      Employee.aggregate([
        {
          $match: {
            department: { $nin: ["", null] }
          }
        },
        {
          $group: {
            _id: "$department",
            count: { $sum: 1 }
          }
        }
      ]),

      // Employees in each city
      Employee.aggregate([
        {
          $group: {
            _id: "$city",
            count: { $sum: 1 }
          }
        },
        {
          $sort: { count: -1 }
        }
      ])

    ]);
    res.json({
      totalEmployees,
      totalSalary: salaryStats[0]?.totalSalary || 0,
      averageSalary: salaryStats[0]?.averageSalary || 0,
      totalDepartments: departments.length,
      departmentStats,
      cityStats
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get recent employees
router.get("/recent", async (req, res) => {
  try {
    const employees = await Employee.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name department city createdAt");

    res.json(employees);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get all employees
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get one employee by id
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid employee ID" });
    }

    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add employee
router.post("/", async (req, res) => {
  try {
    if (await emailExists(req.body.email)) {
  return res.status(400).json({ message: "Email already exists" });
}
  const { password, ...data } = req.body;

if (password) {
  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }
  data.password = await bcrypt.hash(password, 10);  // Salt Rounds or Cost Factor
}

const employee = await Employee.create(data);
    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update employee
router.post("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
     
    }

    // Separate the passwords from the rest of the data.
    const { password, ...data } = req.body;

    // If the password is written down, then hash
    if (password) {
      if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }
      data.password = await bcrypt.hash(password, 10);
    }

    if (await emailExists(data.email, req.params.id)) {
  return res.status(400).json({ message: "Email already exists" });
}

    // save in database 
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete employee
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid employee ID" });
    }

    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;