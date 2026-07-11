const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const authGuard = require("../middleware/authGuard");
const isCafeteriaStaff = require("../middleware/isCafeteriaStaff");
const {
  createMenuItem,
  getAllMenuItems,
  updateMenuItem,
  deleteMenuItem,
  placeOrder,
  getAllOrders,
  getMyOrders,
  updateOrderStatus,
  getCafeteriaStats,
} = require("../controller/cafeteriaController");

// Multer setup for cafeteria images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/cafeteria"));
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.test(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// Menu Items
router.get("/items", authGuard, getAllMenuItems);
router.post("/items", authGuard, isCafeteriaStaff, upload.single("image"), createMenuItem);
router.put("/items/:id", authGuard, isCafeteriaStaff, upload.single("image"), updateMenuItem);
router.delete("/items/:id", authGuard, isCafeteriaStaff, deleteMenuItem);

// Orders
router.post("/orders", authGuard, placeOrder);
router.get("/orders", authGuard, isCafeteriaStaff, getAllOrders);
router.get("/orders/my", authGuard, getMyOrders);
router.put("/orders/:id/status", authGuard, isCafeteriaStaff, updateOrderStatus);

// Stats
router.get("/stats", authGuard, isCafeteriaStaff, getCafeteriaStats);

module.exports = router;
