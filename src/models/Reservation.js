import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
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
  enum: ["Car", "Bike", "Jeep", "Bus"],
  required: true,
},

    reservedAt: {
      type: Date,
      default: Date.now,
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Active", "Expired", "Cancelled", "Completed"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Reservation", reservationSchema);