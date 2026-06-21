const router = require("express").Router(); 
const {createAnnouncement,getAllAnnouncements,getCourseAnnouncements,getMyAnnouncements,getAnnouncementById,updateAnnouncement,deleteAnnouncement} =require("../controller/announcementController");

const authGuard = require("../middleware/authGuard");
const isFacultyorAdmin = require("../middleware/isFacutlyorAdmin");

// Routes for Faculty and Admin only (CRUD operations) — MUST be before /:id
router.post("/create", authGuard, isFacultyorAdmin, createAnnouncement );           // Create announcement
router.get("/my-announcements", authGuard, isFacultyorAdmin, getMyAnnouncements);  // Get own announcements
router.put("/update/:id", authGuard, isFacultyorAdmin, updateAnnouncement);        // Update announcement
router.delete("/delete/:id", authGuard, isFacultyorAdmin, deleteAnnouncement);     // Delete announcement

// Routes for ALL authenticated users (placed AFTER specific routes to avoid shadowing)
router.get("/all", authGuard, getAllAnnouncements);                           // Get all announcements (added authGuard)
router.get("/course/:courseId", authGuard, getCourseAnnouncements);    // Get announcements by course
router.get("/:id", authGuard, getAnnouncementById);               // Get single announcement — MUST be last

module.exports = router;
