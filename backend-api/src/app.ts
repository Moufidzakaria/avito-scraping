import express from "express";
import vehicleRoutes from "./routes/vehicle.routes"; // 🆕 زدنا الـ import ديال الـ Routes

const app = express();

app.use(express.json());

// 🆕 ربط الـ Routes بـ السيرفر تحت الـ مسار /api
app.use("/api", vehicleRoutes);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Backend OK 🚀"
    });
});

export default app;