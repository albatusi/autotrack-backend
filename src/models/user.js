import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  document: { type: String, required: true, unique: true },
  role: { type: String, enum: ["admin", "usuario"], default: "usuario" },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  photo: { type: String }, // guardamos la foto como base64 o URL
}, {
  timestamps: true
});

export default mongoose.model("User", userSchema);
