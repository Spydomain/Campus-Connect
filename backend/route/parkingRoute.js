const express = require("express");
const router = express.Router();
const authGuard = require("../middleware/authGuard");
const isGuard = require("../middleware/isGuard");
const { createSlot, getAllSlots, updateSlot, deleteSlot, toggleSlotStatus } = require("../controller/parkingController");

router.get("/slots", authGuard, getAllSlots);
router.post("/slots", authGuard, isGuard, createSlot);
router.put("/slots/:id", authGuard, isGuard, updateSlot);
router.delete("/slots/:id", authGuard, isGuard, deleteSlot);
router.put("/slots/:id/toggle", authGuard, isGuard, toggleSlotStatus);

module.exports = router;
