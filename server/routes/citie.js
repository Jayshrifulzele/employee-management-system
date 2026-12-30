import express from "express";
import mongoose from "mongoose";
import Citie from "../models/Citie.js";

const router = express.Router();

// get all city
router.get("/", async (req, res)=>{
  try{
    const citie = await Citie.find();
    res.json(citie)
  }catch(error){
    res.status(500).json({ message: error.message });
  }
});

// Add city
router.post("/", async (req, res)=>{
  try{
    const citie = await Citie.create(req.body);
    res.status(201).json(citie)
  } catch (error){
    res.status(400).json({message: error.message})
  }
});

// Get one citie by id
router.get("/:id", async(req, res)=>{
  try{
    if(!mongoose.isValidObjectId(req.params.id)){
      return res.status(400).json({message: "Invalid citie id"})
    }

    const citie = await Citie.findById(req.params.id);

    if(!citie){
      return res.status(400).json({message: "Citie not found"})
    }
    res.json(citie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }co
});

// update city
router.post("/:id", async(req, res)=>{
  try{
    if(!mongoose.isValidObjectId(req.params.id)){
      return res.status(400).json({ message: "Invalid citie ID" });
    }

    const citie = await Citie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true}
    );

    if(!citie){
      return res.status(404).json({ message: "City not found" });
    }
    res.json(citie)
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete country
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid city ID",
      });
    }

    const city = await Citie.findByIdAndDelete(req.params.id);

    if (!city) {
      return res.status(404).json({
        message: "City not found",
      });
    }

    res.json({
      message: "City deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;