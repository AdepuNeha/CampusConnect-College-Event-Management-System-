const Venue = require("../models/Venue");

exports.createVenue = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Only admins can add venues" });
  }

  try {
    const { name, location, capacity } = req.body;
    const venue = new Venue({ name, location, capacity });
    await venue.save();
    res.status(201).json({ message: "Venue created", venue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllVenues = async (req, res) => {
  try {
    const venues = await Venue.find();
    res.json(venues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.bookVenue = async (req, res) => {
  const { date, eventId } = req.body;

  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) return res.status(404).json({ message: "Venue not found" });

    // Conflict check
    const clash = venue.bookings.find((booking) =>
      new Date(booking.date).toDateString() === new Date(date).toDateString()
    );

    if (clash) {
      return res.status(400).json({ message: "Venue already booked on this date" });
    }

    // Save booking
    venue.bookings.push({ date, eventId });
    await venue.save();

    res.json({ message: "Venue booked successfully", venue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
