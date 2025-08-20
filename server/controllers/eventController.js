const Event = require("../models/Event");
const User = require("../models/User");

// ✅ Create Event
exports.createEvent = async (req, res) => {
  const { title, description, category, startDate, endDate, venue, posterUrl } = req.body;

  try {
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
    res.status(201).json({ message: "Event created and sent for approval", event });
  } catch (err) {
    console.error("❌ Error creating event:", err.stack);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get All Events (admin/faculty/student)
exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate("createdBy", "name email role")
      .populate("attendees", "name email");

    res.json(events);
  } catch (err) {
    console.error("❌ Error fetching all events:", err.stack);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get Events Created by Club Head
exports.getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ createdBy: req.user.id })
      .populate("createdBy", "name email role")
      .populate("attendees", "name email");

    res.json(events);
  } catch (err) {
    console.error("❌ Error fetching user's events:", err.stack);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Approve Event (Only Faculty)
exports.approveEvent = async (req, res) => {
  if (req.user.role !== "faculty") {
    return res.status(403).json({ message: "Only faculty can approve events" });
  }

  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );
    res.json({ message: "Event approved", event });
  } catch (err) {
    console.error("❌ Error approving event:", err.stack);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Reject Event (Only Faculty)
exports.rejectEvent = async (req, res) => {
  if (req.user.role !== "faculty") {
    return res.status(403).json({ message: "Only faculty can reject events" });
  }

  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    res.json({ message: "Event rejected", event });
  } catch (err) {
    console.error("❌ Error rejecting event:", err.stack);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Register for Event (Handles already registered + errors)
exports.registerForEvent = async (req, res) => {
  try {
    console.log("👉 req.user:", req.user); // Add
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized: User not found in token." });
    }

    console.log("🔍 Fetching event with ID:", req.params.id); // Add
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    console.log("✅ Event found:", event.title);
    console.log("👥 Attendees:", event.attendees);

    const alreadyRegistered = event.attendees.map(id => String(id)).includes(req.user.id);
    if (alreadyRegistered) {
      return res.status(400).json({ message: "Already registered" });
    }

    event.attendees.push(req.user.id);
    await event.save();
    console.log("💾 Event saved with new attendee");

    const updatedEvent = await Event.findById(event._id).populate("attendees", "name email");
    console.log("📦 Updated Event Populated:", updatedEvent);

    res.json({ message: "Registered successfully", event: updatedEvent });

  } catch (err) {
    console.error("❌ Registration error:", err.stack);
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};
