import mongoose from "mongoose";

const likeSchema = new mongoose.Schema(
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

// Prevent duplicate likes (same user can't like same food twice)
likeSchema.index({ user: 1, food: 1 }, { unique: true }); // 🔥 BONUS FIX

const Like = mongoose.model("Like", likeSchema); // ✅ Capitalized

export default Like;