import mongoose from "mongoose";

const saveSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // ✅ FIXED (capitalized)
      required: true,
    },
    food: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Food", // ✅ FIXED (capitalized)
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate saves (same user can't save same food twice)
saveSchema.index({ user: 1, food: 1 }, { unique: true }); // 🔥 IMPORTANT

const Save = mongoose.model("Save", saveSchema); // ✅ Capitalized

export default Save;