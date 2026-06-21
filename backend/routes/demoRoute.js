import express from "express";
import { submitDemoRequest, getAllDemoRequests, updateDemoStatus } from "../controllers/demoController.js";
import { isAdmin, isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post("/request", submitDemoRequest);
router.get("/getall", isAuthenticated, isAdmin, getAllDemoRequests);
router.put("/update/:id", isAuthenticated, isAdmin, updateDemoStatus);

export default router;
