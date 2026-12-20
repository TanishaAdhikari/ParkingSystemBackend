const calculateParkingFee = (entryTime, exitTime) => {

    const milliseconds = exitTime - entryTime;

    const minutes = Math.ceil(milliseconds / (1000 * 60));

    if (minutes <= 60) {

        return {
            duration: minutes,
            amount: 50
        };

    }

    const extraMinutes = minutes - 60;

    const extraHalfHours = Math.ceil(extraMinutes / 30);

    return {

        duration: minutes,

        amount: 50 + (extraHalfHours * 25)

    };

};

export default calculateParkingFee;