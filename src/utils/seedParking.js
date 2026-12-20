import ParkingSlot from "../models/ParkingSlot.js";

const seedParking = async () => {
  console.log("Seed Parking function started");
  
  const defaultSlots = [
    {
      slotId: "A1",
      sensorId: "SensorA1",
      status: "Available",
    },
    {
      slotId: "A2",
      sensorId: "SensorA2",
      status: "Available",
    },
    {
      slotId: "B1",
      sensorId: "SensorB1",
      status: "Available",
    },
    {
      slotId: "B2",
      sensorId: "SensorB2",
      status: "Available",
    },
  ];

 for (const slot of defaultSlots) {

    const exists = await ParkingSlot.findOne({
      slotId: slot.slotId,
    });

    if (!exists) {

      await ParkingSlot.create(slot);

      console.log(`${slot.slotId} created`);

    }

  }

  console.log("Parking seeding completed.");

};
// even delete vayo vane pani it inserts the missing one
export default seedParking;