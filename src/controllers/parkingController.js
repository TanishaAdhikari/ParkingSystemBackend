import ParkingSlot from "../models/ParkingSlot.js";
import ParkingSession from "../models/ParkingSession.js";
export const getAllSlots = async (req, res) => {
  try {
    const slots = await ParkingSlot.find();

    res.status(200).json(slots);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


export const getCurrentParking = async (req, res) => {
  try {

    const sessions = await ParkingSession.find({
      userId: req.user._id,
      status: "Active",
    });

    if (sessions.length===0) {
      return res.json([]);
    }
    const currentParking = sessions.map((session) => {

    const now = new Date();

    const durationMinutes =
        Math.floor((now - session.entryTime) / 1000 / 60);

    let fee = 50;

    if (durationMinutes > 60) {

        fee += Math.ceil((durationMinutes - 60) / 30) * 25;

    }

    return {

        ...session.toObject(),

        currentDuration: durationMinutes,

        currentFee: fee,

    };

});

res.json(currentParking);
  }
   catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }   
};
export const getParkingHistory = async (req, res) => {
    try {
        const sessions = await ParkingSession.find({
            userId: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json(sessions);

    } catch (error) {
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
        res.status(500).json({
            message: error.message
        });
    }
};