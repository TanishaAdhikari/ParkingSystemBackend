import mongoose from "mongoose";

const parkingSlotSchema = new mongoose.Schema(
  {
    slotId: {
      type: String,
      required: true,
      unique: true,
    },

    status: {
      type: String,
      enum: ["Available", "Reserved", "Occupied"],
      default: "Available",
    },

    sensorId: {
      type: String,
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

const ParkingSlot = mongoose.model("ParkingSlot", parkingSlotSchema);

export default ParkingSlot;