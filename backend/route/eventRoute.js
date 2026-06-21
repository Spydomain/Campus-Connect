const router = require("express").Router();
const {
    createEvent,
    getAllEvents,
    getCourseEvents,
    getMyEvents,
    getEventById,
    updateEvent,
    deleteEvent
} = require("../controller/eventController");
const authGuard = require("../middleware/authGuard");
const isFacultyorAdmin = require("../middleware/isFacutlyorAdmin");

// Routes for Faculty and Admin only (CRUD operations) — MUST be before /:id
router.post("/create", authGuard, isFacultyorAdmin, createEvent);           // Create event
router.get("/my-events", authGuard, isFacultyorAdmin, getMyEvents);         // Get own events

// Routes for ALL authenticated users — specific paths BEFORE wildcard
router.get("/all", authGuard, getAllEvents);                    // Get all events
router.get("/course/:courseId", authGuard, getCourseEvents);    // Get events by course

// Wildcard routes MUST be last
router.get("/:id", authGuard, getEventById);                   // Get single event
router.put("/:id", authGuard, isFacultyorAdmin, updateEvent);        // Update event
router.delete("/:id", authGuard, isFacultyorAdmin, deleteEvent);     // Delete event

module.exports = router;