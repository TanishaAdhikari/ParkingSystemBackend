
import { timingSafeEqual } from "crypto";

const iotAuth = (req, res, next) => {
    const expectedSecret = process.env.IOT_SECRET;
    const providedSecret = req.headers["x-iot-secret"];

    if (!expectedSecret) {
        return res.status(500).json({
            message: "IoT authentication is not configured"
        });
    }

    if (typeof providedSecret !== "string") {
        return res.status(401).json({
            message: "Unauthorized IoT device"
        });
    }

    const expected = Buffer.from(expectedSecret);
    const provided = Buffer.from(providedSecret);

    if (
        expected.length !== provided.length ||
        !timingSafeEqual(expected, provided)
    ) {
        return res.status(401).json({
            message: "Unauthorized IoT device"
        });
    }

    next();
};

export default iotAuth;
