const express = require("express");
const {
  createVenue,
  getAllVenues,
  bookVenue
} = require("../controllers/venueController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/create", authMiddleware, createVenue);        // only admin
router.get("/", getAllVenues);                              // public
router.post("/book/:id", authMiddleware, bookVenue);        // club heads

module.exports = router;

// // const express = require("express");
// // const router = express.Router();

// // const {
// //   createVenue,
// //   getAllVenues,
// //   bookVenue
// // } = require("../controllers/venueController");

// // const { verifyToken, isClubHead, isFacultyOrAdmin } = require("../middleware/auth");

// // // ✅ Create a venue (admin/faculty only)
// // router.post("/create", verifyToken, isFacultyOrAdmin, createVenue);

// // // ✅ Public - Get all venues
// // router.get("/", getAllVenues);

// // // ✅ Book a venue (club head only)
// // router.post("/book/:id", verifyToken, isClubHead, bookVenue);

// // module.exports = router;

// // const express = require("express");
// // const router = express.Router();

// // const {
// //   createVenue,
// //   getAllVenues,
// //   bookVenue
// // } = require("../controllers/venueController");

// // const { verifyToken, isClubHead, isFacultyOrAdmin } = require("../middleware/auth");

// // router.post("/create", verifyToken, isFacultyOrAdmin, createVenue);
// // router.get("/", getAllVenues);
// // router.post("/book/:id", verifyToken, isClubHead, bookVenue);

// // module.exports = router;

// // const express = require("express");
// // const router = express.Router();
// // const { createVenue, getAllVenues, bookVenue } = require("../controllers/venueController");
// // const { verifyToken, isClubHead, isFacultyOrAdmin } = require("../middleware/auth");

// // router.post("/create", verifyToken, isFacultyOrAdmin, createVenue);
// // router.get("/", getAllVenues);
// // router.post("/book/:id", verifyToken, isClubHead, bookVenue);

// // module.exports = router;  // ✅ Don't forget this!

// const express = require("express");
// const router = express.Router();

// const { createVenue, getAllVenues, bookVenue } = require("../controllers/venueController");
// const { verifyToken, isClubHead, isFacultyOrAdmin } = require("../middleware/auth");

// router.post("/create", verifyToken, isFacultyOrAdmin, createVenue);
// router.get("/", getAllVenues);
// router.post("/book/:id", verifyToken, isClubHead, bookVenue);

// module.exports = router;
