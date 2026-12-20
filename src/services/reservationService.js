import Reservation from "../models/Reservation.js";
import ParkingSlot from "../models/ParkingSlot.js";

export const expireReservations = async () => {
  try {
    const expiredReservations = await Reservation.find({
      status: "Active",
      expiresAt: { $lte: new Date() }, //Find every reservation whose expiry time is
      // less than current time ex: current time:10.15 reservation expires:10:10
    });

    for (const reservation of expiredReservations) {
      reservation.status = "Expired";
      await reservation.save();

      const slot = await ParkingSlot.findOne({
        slotId: reservation.slotId,
      });

      if (slot) {
        slot.status = "Available";
        await slot.save();
      }

      console.log(
        `Reservation expired for slot ${reservation.slotId}`
      );
    }
  } catch (error) {
    console.log(error);
  }
};