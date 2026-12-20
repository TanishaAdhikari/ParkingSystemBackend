import ParkingSlot from "../models/ParkingSlot.js";
import Reservation from "../models/Reservation.js";
import ParkingSession from "../models/ParkingSession.js";
import User from "../models/User.js";

export const getDashboard = async (req, res) => {
  try {

    const totalSlots = await ParkingSlot.countDocuments();

    const available = await ParkingSlot.countDocuments({
      status: "Available",
    });

    const reserved = await ParkingSlot.countDocuments({
      status: "Reserved",
    });

    const occupied = await ParkingSlot.countDocuments({
      status: "Occupied",
    });
    
    const activeReservations = await Reservation.countDocuments({
    status: "Active",
    expiresAt: { $gt: new Date() },
});

const reservationDetails = await Reservation.find({
    status: "Active",
    expiresAt: { $gt: new Date() },
})
.populate("userId", "name email phone")
.sort({ reservedAt: -1 });

    const activeSessions = await ParkingSession.find({
      status: "Active",
    }).populate("userId", "name email");

    const completedSessions = await ParkingSession.find({
      status: "Completed",
    });

    let totalRevenue = 0;

    completedSessions.forEach((session) => {
      totalRevenue += session.amountPaid;
    });

    res.json({
      totalSlots,
      available,
      reserved,
      occupied,
      activeReservations,
      reservationDetails,
      activeSessions,
      totalRevenue,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


export const getAllUsers = async (req, res) => {
    try {

        const users = await User.find().select("-password");

        res.json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};
export const getUserById = async (req, res) => {

    try {

        const user = await User.findById(req.params.id)
            .select("-password");

        if (!user) {

            return res.status(404).json({

                message: "User not found"

            });

        }

        res.json(user);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};
export const getAllParkingHistory = async (req, res) => {
    try {
        const sessions = await ParkingSession.find()
            .populate("userId", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(sessions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};