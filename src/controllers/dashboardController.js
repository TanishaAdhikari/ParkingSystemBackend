import ParkingSlot from "../models/ParkingSlot.js";
import Reservation from "../models/Reservation.js";

export const getDashboard = async (req, res) => {
  try {

    const slots = await ParkingSlot.find();

    const dashboardSlots = await Promise.all(

      slots.map(async (slot) => {

        let reservation = null;

        if (slot.status === "Reserved") {

          reservation = await Reservation.findOne({
            slotId: slot.slotId,
            status: "Active",
          });

        }

        return {
          ...slot.toObject(),
          expiresAt: reservation ? reservation.expiresAt : null,
        };

      })

    );

    res.json(dashboardSlots);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};