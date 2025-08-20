// // server/routes/adminRoutes.js

// const express = require("express");
// const router = express.Router();
// const adminController = require("../controllers/adminController");
// const verifyToken = require("../middleware/authMiddleware");
// const isAdmin = require("../middleware/isAdmin");

// // Admin-only routes for dashboard stats
// router.get("/stats/users", verifyToken, isAdmin, adminController.getUserStats);
// router.get("/stats/clubs", verifyToken, isAdmin, adminController.getActiveClubs);
// router.get("/stats/venues", verifyToken, isAdmin, adminController.getPopularVenues);

// module.exports = router;

// server/routes/adminRoutes.js

// const express = require("express");
// const router = express.Router();
// const adminController = require("../controllers/adminController");
// const verifyToken = require("../middleware/authMiddleware");
// const isAdmin = require("../middleware/isAdmin");

// // ✅ Combined route for Admin Dashboard metrics
// router.get("/metrics", verifyToken, isAdmin, adminController.getAdminMetrics);

// module.exports = router;


// server/routes/adminRoutes.js

// const express = require("express");
// const router = express.Router();
// const adminController = require("../controllers/adminController");
// const verifyToken = require("../middleware/authMiddleware");
// const isAdmin = require("../middleware/isAdmin");

// // ✅ Combined route for Admin Dashboard metrics
// router.get("/metrics", verifyToken, isAdmin, adminController.getAdminMetrics);

// module.exports = router;

// const express = require("express");
// const router = express.Router();
// const { verifyToken, isAdmin } = require("../middleware/auth");
// const User = require("../models/User");
// const Event = require("../models/Event");

// // ✅ Admin metrics route
// router.get("/metrics", verifyToken, isAdmin, async (req, res) => {
//   try {
//     const userCount = await User.countDocuments();
//     const mostActiveClubs = await Event.aggregate([
//     { $match: { status: "approved", clubName: { $ne: null } } },
//       { $group: { _id: "$createdBy.clubName", count: { $sum: 1 } } },
//       { $sort: { count: -1 } },
//       { $limit: 5 },
//       { $project: { name: "$_id", count: 1, _id: 0 } }
//     ]);

//     const topVenues = await Event.aggregate([
//       { $group: { _id: "$venue", count: { $sum: 1 } } },
//       { $sort: { count: -1 } },
//       { $limit: 5 },
//       { $project: { venue: "$_id", count: 1, _id: 0 } }
//     ]);

//     res.json({ userCount, mostActiveClubs, topVenues });
//   } catch (error) {
//     console.error("Metrics Error:", error);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// });

// module.exports = router;

// adminRoutes.js

const express = require("express");
const router = express.Router();
const { verifyToken, isAdmin } = require("../middleware/auth");

// ⬇️ Import the controller function instead of writing logic here
const { getAdminMetrics } = require("../controllers/adminController");

// ⬇️ Define the route and delegate logic to controller
router.get("/metrics", verifyToken, isAdmin, getAdminMetrics);

module.exports = router;
