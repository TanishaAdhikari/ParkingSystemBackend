import Reservation from "../models/Reservation.js";
import ParkingSlot from "../models/ParkingSlot.js";

const startReservationExpiryJob = () => {

    setInterval(async () => {

        try {

            const expiredReservations = await Reservation.find({
                status: "Active",
                expiresAt: { $lte: new Date() }
            });

            for (const reservation of expiredReservations) {

                reservation.status = "Expired";
                await reservation.save();

                const slot = await ParkingSlot.findOne({
                    slotId: reservation.slotId
                });

                if (slot) {

                    slot.status = "Available";
                    await slot.save();

                }

                console.log(
                    `Reservation expired for Slot ${reservation.slotId}`
                );

            }

        } catch (error) {

            console.log(error);

        }

    }, 10000); // Every 10 seconds

};

export default startReservationExpiryJob;