import mongoose from "mongoose";

const parkingSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    slotId: {
      type: String,
      required: true,
    },
    vehicleNumber: {
    type: String,
    required: true,
    },

  vehicleType: {
  type: String,
  required: true,
},

    entryTime: {
      type: Date,
      default: Date.now,
    },

    exitTime: {
      type: Date,
    },

    duration: {
      type: Number,
      default: 0,
    },

    amountPaid: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["Active", "Completed"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("ParkingSession", parkingSessionSchema);