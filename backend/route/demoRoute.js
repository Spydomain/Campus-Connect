const express = require("express");
const { submitDemoRequest, getAllDemoRequests, updateDemoStatus } = require("../controller/demoController");
const authGuard = require("../middleware/authGuard");
const isAdmin = require("../middleware/isAdmin");

const router = express.Router();

router.post("/request", submitDemoRequest);
router.get("/getall", authGuard, isAdmin, getAllDemoRequests);
router.put("/update/:id", authGuard, isAdmin, updateDemoStatus);

module.exports = router;
