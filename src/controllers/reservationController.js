
import ParkingSlot from "../models/ParkingSlot.js";
import Reservation from "../models/Reservation.js";
import ParkingSession from "../models/ParkingSession.js";

// RESERVE PARKING SLOT

export const reserveSlot = async (req, res) => {
    try {
        const { slotId, vehicleMode } = req.body;
        const userId = req.user._id;

        let vehicleNumber;
        let vehicleType;

        // Use the vehicle registered to the account
        if (vehicleMode === "registered") {
            vehicleNumber = req.user.vehicleNumber?.trim();
            vehicleType = req.user.vehicleType;
        }

        // Use another vehicle for this reservation only
        else if (vehicleMode === "other") {
            vehicleNumber = req.body.vehicleNumber?.trim();
            vehicleType = req.body.vehicleType;
        }

        else {
            return res.status(400).json({
                message: "Please select a valid vehicle option."
            });
        }

        if (!vehicleNumber || !vehicleType) {
            return res.status(400).json({
                message: "Vehicle number and type are required."
            });
        }

        const allowedTypes = ["Car", "Bike", "Jeep", "Bus"];

        if (!allowedTypes.includes(vehicleType)) {
            return res.status(400).json({
                message: "Invalid vehicle type."
            });
        }

        if (!slotId) {
            return res.status(400).json({
                message: "Parking slot is required."
            });
        }

        const escapedVehicleNumber = vehicleNumber.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        // Check if this vehicle already has an active reservation
        const vehicleExistsInReservation = await Reservation.findOne({
            vehicleNumber: {
                $regex: `^${escapedVehicleNumber}$`,
                $options: "i"
            },
            status: "Active",
            expiresAt: { $gt: new Date() }
        });

        // Check if this vehicle is already parked
        const vehicleExistsInParking = await ParkingSession.findOne({
            vehicleNumber: {
                $regex: `^${escapedVehicleNumber}$`,
                $options: "i"
            },
            status: "Active"
        });

        if (vehicleExistsInReservation || vehicleExistsInParking) {
            return res.status(409).json({
                message: "This vehicle already has an active reservation or parking session."
            });
        }

        const slot = await ParkingSlot.findOne({ slotId });

        if (!slot) {
            return res.status(404).json({
                message: "Parking slot not found."
            });
        }

        if (slot.status !== "Available") {
            return res.status(400).json({
                message: "Slot is not available."
            });
        }

        // Reservation expires after 5 minutes
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        const reservation = await Reservation.create({
            userId,
            slotId,
            vehicleNumber,
            vehicleType,
            expiresAt
        });

        slot.status = "Reserved";
        await slot.save();

        return res.status(201).json({
            message: "Slot reserved successfully",
            reservation
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// CANCEL RESERVATION
export const cancelReservation = async (req, res) => {
    try {
        const { reservationId } = req.params;

        const reservation = await Reservation.findOne({
            _id: reservationId,
            userId: req.user._id,
            status: "Active",
            expiresAt: { $gt: new Date() }
        });

        if (!reservation) {
            return res.status(404).json({
                message: "Active reservation not found or you are not authorized to cancel it."
            });
        }

        reservation.status = "Cancelled";
        await reservation.save();

        const slot = await ParkingSlot.findOne({
            slotId: reservation.slotId,
            status: "Reserved"
        });

        if (slot) {
            slot.status = "Available";
            await slot.save();
        }

        return res.status(200).json({
            message: "Reservation cancelled successfully."
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
