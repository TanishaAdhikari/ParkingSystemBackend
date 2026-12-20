import ParkingSlot from "../models/ParkingSlot.js";
import Reservation from "../models/Reservation.js";
import ParkingSession from "../models/ParkingSession.js";
import calculateParkingFee from "../utils/parkingFeeCalculator.js";

export const sensorUpdate = async (req, res) => {
  try{
    console.log("Request Body:",req.body);
    const { sensorId, occupied } = req.body;
    if (typeof occupied !== "boolean") {
    return res.status(400).json({
        message: "occupied must be true or false"
    });
}
    console.log("Sensor ID:", sensorId);
     console.log("Occupied:",occupied);
    const slot = await ParkingSlot.findOne({ sensorId });
      console.log("Slot Found:",slot);
    if (!slot) {
      return res.status(404).json({
        message: "Sensor not found",
      });
    }

    if (occupied) {

      console.log("Looking for slot:", slot.slotId);

const allReservations = await Reservation.find();
console.log("All reservations:", allReservations);

const reservationFilter = {
  slotId: slot.slotId,
  status: "Active",
  expiresAt: { $gt: new Date() },
};

// When called from the website, restrict it to the logged-in user.
// Actual ESP32 requests use device authentication instead.
if (req.user?._id) {
  reservationFilter.userId = req.user._id;
}

const reservation = await Reservation.findOne(reservationFilter);
console.log("Matched reservation:", reservation);

      if (!reservation) {
        return res.status(400).json({
          message: "No active reservation found",
        });
      }

      reservation.status = "Completed";

      await reservation.save();

      slot.status = "Occupied";

      await slot.save();

      const session = await ParkingSession.create({
        userId: reservation.userId,
        slotId: slot.slotId,
        vehicleNumber: reservation.vehicleNumber,
        vehicleType: reservation.vehicleType,
        entryTime: new Date(),
      });

      return res.status(200).json({
        message: "Parking Session Started",
        session,
      });

    }

    const sessionFilter = {
  slotId: slot.slotId,
  status: "Active",
};

if (req.user?._id) {
  sessionFilter.userId = req.user._id;
}

const session = await ParkingSession.findOne(sessionFilter);
if (!session) {

    return res.status(404).json({

        message: "Active parking session not found"

    });

}

const exitTime = new Date();

const result = calculateParkingFee(

    session.entryTime,

    exitTime

);

session.exitTime = exitTime;

session.duration = result.duration;

session.amountPaid = result.amount;

session.status = "Completed";

await session.save();

slot.status = "Available";

await slot.save();

return res.status(200).json({

    message: "Parking Session Completed",

    session

});

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};
