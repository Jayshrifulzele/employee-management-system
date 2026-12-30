import mongoose from "mongoose";

const stateSchema = new mongoose.Schema(
  {
    name:{
      type: String,
      required: true,
      trim: true
    },

    countryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Country",
    required: true
    }
  },
 
  {timestamps: true}
)

const State = mongoose.model("State", stateSchema); 

export default State;