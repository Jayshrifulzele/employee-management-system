import express from "express";
import mongoose from "mongoose";
import State from "../models/State.js";

const router = express.Router();

// get all cities
router.get("/", async (req, res)=>{
  try{
    const state = await State.find();
    res.json(state)
  }catch(error){
    res.status(500).json({ message: error.message });
  }
});

// Add state
router.post("/", async (req, res)=>{
  try{
    const state = await State.create(req.body);
    res.status(201).json(state)
  } catch (error){
    res.status(400).json({message: error.message})
  }
});

// Get one state by id
router.get("/:id", async(req, res)=>{
  try{
    if(!mongoose.isValidObjectId(req.params.id)){
      return res.status(400).json({message: "Invalid state id"})
    }

    const state = await State.findById(req.params.id);

    if(!state){
      return res.status(400).json({message: "State not found"})
    }
    res.json(state);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// update state
router.post("/:id", async(req, res)=>{
  try{
    if(!mongoose.isValidObjectId(req.params.id)){
      return res.status(400).json({ message: "Invalid state ID" });
    }

    const state = await State.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true}
    );

    if(!state){
      return res.status(404).json({ message: "State not found" });
    }
    res.json(state)
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// delete state
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid state ID",
      });
    }

    const state = await State.findByIdAndDelete(req.params.id);

    if (!state) {
      return res.status(404).json({
        message: "State not found",
      });
    }

    res.json({
      message: "State deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;