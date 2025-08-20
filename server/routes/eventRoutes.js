const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
const Event = require("../models/Event");
const eventController = require("../controllers/eventController");
const authMiddleware = require("../middleware/auth");

const { verifyToken, isClubHead, isFacultyOrAdmin } = authMiddleware;

// ✅ Create Event (Club Head only)
router.post("/create", verifyToken, isClubHead, async (req, res) => {
  try {
    const {
      title, description, category,
      startDate, endDate, venue, posterUrl
    } = req.body;

    const event = new Event({
      title,
      description,
      category,
      startDate,
      endDate,
      venue,
      posterUrl,
      createdBy: req.user.id
    });

    await event.save();
    res.status(201).json({ message: "Event created and pending approval.", event });
  } catch (err) {
    res.status(500).json({ error: "Failed to create event." });
  }
});

// ✅ GET Events with Role-Based Filtering
router.get("/", async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  let role = "student";

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");
      role = decoded.role;
    } catch (err) {
      console.error("Invalid token in GET /api/events:", err.message);
    }
  }

  const filter = role === "student" ? { status: "approved" } : {};

  try {
    const events = await Event.find(filter).populate("attendees", "name email");
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch events." });
  }
});

// ✅ Club Head - Get Own Events
router.get("/mine", verifyToken, isClubHead, async (req, res) => {
  try {
    const events = await Event.find({ createdBy: req.user.id }).populate("attendees", "name email");
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch your events." });
  }
});

// ✅ Get All Events (Admin/Faculty - History)
router.get("/all", verifyToken, isFacultyOrAdmin, async (req, res) => {
  try {
    const events = await Event.find({}).populate("attendees", "name email");
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch all events." });
  }
});

// ✅ Approve Event
router.put("/:id/approve", verifyToken, isFacultyOrAdmin, async (req, res) => {
  try {
    await Event.findByIdAndUpdate(req.params.id, { status: "approved" });
    res.json({ message: "Event approved." });
  } catch (err) {
    res.status(500).json({ error: "Approval failed." });
  }
});

// ✅ Reject Event
router.put("/:id/reject", verifyToken, isFacultyOrAdmin, async (req, res) => {
  try {
    await Event.findByIdAndUpdate(req.params.id, { status: "rejected" });
    res.json({ message: "Event rejected." });
  } catch (err) {
    res.status(500).json({ error: "Rejection failed." });
  }
});

// ✅ Register for Event

router.put("/:id/register", verifyToken, eventController.registerForEvent);



// ✅ Delete Event (by creator or admin/faculty)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found." });

    const isOwner = event.createdBy.toString() === req.user.id;
    const isPrivileged = req.user.role === "admin" || req.user.role === "faculty";

    if (isOwner || isPrivileged) {
      await event.remove();
      res.json({ message: "Event deleted." });
    } else {
      res.status(403).json({ message: "Not authorized to delete this event." });
    }
  } catch (err) {
    res.status(500).json({ error: "Event deletion failed." });
  }
});

module.exports = router;
