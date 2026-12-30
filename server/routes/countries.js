import express from "express";
import mongoose from "mongoose";
import Country from "../models/Country.js";

const router = express.Router();

// get all country
router.get("/", async (req, res)=>{
  try{
    const country = await Country.find();
    res.json(country)
  }catch(error){
    res.status(500).json({ message: error.message });
  }
});

// Add country
router.post("/", async (req, res)=>{
  try{
    const country = await Country.create(req.body);
    res.status(201).json(country)
  } catch (error){
    res.status(400).json({message: error.message})
  }
});

// Get one country by id
router.get("/:id", async(req, res)=>{
  try{
    if(!mongoose.isValidObjectId(req.params.id)){
      return res.status(400).json({message: "Invalid country id"})
    }

    const country = await Country.findById(req.params.id);

    if(!country){
      return res.status(400).json({message: "country not found"})
    }
    res.json(country);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// update country
router.post("/:id", async(req, res)=>{
  try{
    if(!mongoose.isValidObjectId(req.params.id)){
      return res.status(400).json({ message: "Invalid country ID" });
    }

    const country = await Country.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true}
    );

    if(!country){
      return res.status(404).json({ message: "country not found" });
    }
    res.json(country)
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// Delete country
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid country ID",
      });
    }

    const country = await Country.findByIdAndDelete(req.params.id);

    if (!country) {
      return res.status(404).json({
        message: "Country not found",
      });
    }

    res.json({
      message: "Country deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
export default router;