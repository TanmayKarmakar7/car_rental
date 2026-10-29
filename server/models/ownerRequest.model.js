import mongoose from "mongoose";

const ownerRequestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    contactNumber: { type: String, default: "" },
    carName: { type: String, required: true },
    brand: { type: String, required: true },
    year: { type: Number, required: true },
    city: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("OwnerRequest", ownerRequestSchema);