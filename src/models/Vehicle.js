import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema({
  plate: { type: String, required: true, unique: true },
  brand: { type: String },
  type: { type: String, enum: ["Car", "Motorcycle", "Truck"], required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

export default mongoose.model("Vehicle", vehicleSchema);
