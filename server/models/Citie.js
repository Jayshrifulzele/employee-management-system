import mongoose from "mongoose";

const citieSchema = new mongoose.Schema(
  {
    name:{
      type: String,
      required: true,
      trim: true
    },

    stateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "State",
    required: true
  }
  },
 
  {timestamps: true}
)

const Citie = mongoose.model("Citie", citieSchema);

export default Citie;