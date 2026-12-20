import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import parkingRoutes from "./src/routes/parkingRoutes.js";
import reservationRoutes from "./src/routes/reservationRoutes.js";
import dashboardRoutes from "./src/routes/dashboardRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import iotRoutes from "./src/routes/iotRoutes.js";
import seedParking from "./src/utils/seedParking.js";
import startReservationExpiryJob from "./src/jobs/reservationExpiryJob.js";
import path from "path";
import userRoutes from "./src/routes/UserRoutes.js";   



dotenv.config();

const startServer = async () => {
    console.log("Step 1: Starting server...");

    await connectDB();
    console.log("Step 2: Database connected");

    await seedParking();
    console.log("Step 3: Seed parking finished");

    startReservationExpiryJob();
    console.log("Step 4: Reservation job started");

    const app = express();



    app.use(cors());
    app.use(express.json());
    app.use("/uploads",express.static(path.join(process.cwd(),"uploads")));
    app.get("/", (req, res) => {
        res.send("Smart Parking Backend Running...");
    });

    app.use("/api/auth", authRoutes);
    app.use("/api/parking", parkingRoutes);
    app.use("/api/reservation", reservationRoutes);
    app.use("/api/iot", iotRoutes);
    app.use("/api/dashboard", dashboardRoutes);
    app.use("/api/admin", adminRoutes);
    app.use("/api/user",userRoutes);
    const server = http.createServer(app);

    const io = new Server(server, {
        cors: {
            origin: "http://localhost:5173",
        },
    });

    app.set("io", io);

    io.on("connection", (socket) => {
        console.log("Client Connected");

        socket.on("disconnect", () => {
            console.log("Client Disconnected");
        });
    });

    const PORT = process.env.PORT || 5000;

    server.listen(PORT, () => {
        console.log(`Server running on ${PORT}`);
    });
};

// Start the application
startServer().catch((err) => {
    console.error("Failed to start server:", err);
});