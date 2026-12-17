
import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },
  category: {
    type: String,
    required: true,
    enum: ["Classroom", "Hostel", "Library", "Wi-Fi", "Water", "Cleanliness", "Other"]
  },
  location: {
    type: String,
    trim: true,
    default: ""
  },
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Resolved"],
    default: "Pending"
  },
  adminNote: {
    type: String,
    default: ""
  },
  history: [{
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"]
    },
    note: {
      type: String,
      default: ""
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  }],
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
}, { timestamps: true });

export default mongoose.model("Complaint", complaintSchema);
