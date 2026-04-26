import mongoose from "mongoose";

const bankSchema = new mongoose.Schema(
  {
    bankName: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
  },

  {
    timestamps: true,
  },
);

const bankModel = mongoose.model("Bank" , bankSchema) ;
export default bankModel