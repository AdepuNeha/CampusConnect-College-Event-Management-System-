const mongoose = require("mongoose");
const User = require("../models/User");
const Event = require("../models/Event");

const getAdminMetrics = async (req, res) => {
  try {
    const userCount = await User.countDocuments();

    let eventsPerCategory = [];
    let topVenues = [];

    // 🟩 Group by category of approved events
    try {
      eventsPerCategory = await Event.aggregate([
        { $match: { status: "approved", category: { $in: ["Technical", "Cultural", "Sports"] } } },
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 }
          }
        },
        {
          $project: {
            category: "$_id",
            count: 1,
            _id: 0
          }
        },
        { $sort: { count: -1 } }
      ]);
    } catch (catErr) {
      console.error("Category aggregation error:", catErr.message);
    }

    // 🟦 Group by venue of approved events
    try {
      topVenues = await Event.aggregate([
        { $match: { status: "approved", venue: { $ne: null } } },
        {
          $group: {
            _id: "$venue",
            count: { $sum: 1 }
          }
        },
        {
          $project: {
            venue: "$_id",
            count: 1,
            _id: 0
          }
        },
        { $sort: { count: -1 } },
        { $limit: 5 }
      ]);
    } catch (venueErr) {
      console.error("Venue aggregation error:", venueErr.message);
    }

    // 📦 Send response
    res.json({
      userCount,
      mostActiveClubsByCategory: eventsPerCategory,
      topVenues
    });

  } catch (err) {
    console.error("Admin Metrics API error:", err.message);
    res.status(500).json({ message: "Failed to load metrics" });
  }
};

module.exports = { getAdminMetrics };
