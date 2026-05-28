import { Router } from "express";
import { getVehicles } from "../controllers/vehicle.controller";

const router = Router();

// هاد الـ Route هو لي غايجيب الداتا لي تسيفات ف الـ Dataset ديال Apify
router.get("/vehicles", getVehicles);

export default router;