import express from "express";
import Employee from "../models/Employee.js";
import Address from "../models/Address.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const employee = await Employee.findById(req.user.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    const addresses = await Address.find({ employeeId: employee._id });
    res.json({ ...employee.toJSON(), addresses });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;