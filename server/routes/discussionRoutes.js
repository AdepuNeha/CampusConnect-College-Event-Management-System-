// // server/routes/discussionRoutes.js
// const express = require("express");
// const router = express.Router();

// let discussions = []; // use DB in real app

// // GET: fetch all or filter by category
// router.get("/", (req, res) => {
//   const { category } = req.query;
//   const filtered = category ? discussions.filter(d => d.category === category) : discussions;
//   res.json(filtered);
// });

// // POST: student posts a query
// router.post("/", (req, res) => {
//   const { title, message, category } = req.body;
//   const newQuery = {
//     _id: Date.now().toString(),
//     title,
//     message,
//     category,
//     replies: [],
//   };
//   discussions.push(newQuery);
//   res.status(201).json({ message: "Query posted", query: newQuery });
// });

// // PUT: club head/admin replies
// router.put("/:id/reply", (req, res) => {
//   const { id } = req.params;
//   const { message } = req.body;
//   const discussion = discussions.find(d => d._id === id);
//   if (!discussion) return res.status(404).json({ message: "Not found" });

//   discussion.replies.push({ _id: Date.now().toString(), message });
//   res.json({ message: "Reply added", discussion });
// });

// module.exports = router;

// const express = require("express");
// const router = express.Router();
// const Discussion = require("../models/discussionModel");

// // POST - Student submits a query
// router.post("/", async (req, res) => {
//   const { title, message, category } = req.body;

//   if (!message || !category) {
//     return res.status(400).json({ message: "Missing fields" });
//   }

//   try {
//     const newQuery = new Discussion({ title, message, category });
//     await newQuery.save();
//     res.status(201).json({ message: "Query submitted", discussion: newQuery });
//   } catch (err) {
//     console.error("Error saving query:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // GET - Club Head fetches queries
// router.get("/", async (req, res) => {
//   try {
//     const queries = await Discussion.find().sort({ createdAt: -1 });
//     res.json(queries);
//   } catch (err) {
//     res.status(500).json({ message: "Failed to fetch discussions" });
//   }
// });

// // PUT - Club Head replies to query
// router.put("/:id/reply", async (req, res) => {
//   const { id } = req.params;
//   const { message } = req.body;

//   try {
//     const discussion = await Discussion.findById(id);
//     if (!discussion) return res.status(404).json({ message: "Query not found" });

//     discussion.replies.push({ message });
//     await discussion.save();

//     res.json({ message: "Reply added", discussion });
//   } catch (err) {
//     res.status(500).json({ message: "Error adding reply" });
//   }
// });

// module.exports = router;

// server/routes/discussionRoutes.js
const express = require("express");
const router = express.Router();
const Discussion = require("../models/discussionModel");

// POST - Student submits a query
router.post("/", async (req, res) => {
  const { title, message, category } = req.body;

  if (!message || !category) {
    return res.status(400).json({ message: "Missing fields" });
  }

  try {
    const newQuery = new Discussion({ title, message, category });
    await newQuery.save();
    res.status(201).json({ message: "Query submitted", discussion: newQuery });
  } catch (err) {
    console.error("Error saving query:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET - Club Head fetches queries
router.get("/", async (req, res) => {
  try {
    const queries = await Discussion.find().sort({ createdAt: -1 });
    res.json(queries);
  } catch (err) {
    console.error("Error fetching queries:", err);
    res.status(500).json({ message: "Failed to fetch discussions" });
  }
});

// PUT - Club Head replies to query
router.put("/:id/reply", async (req, res) => {
  const { id } = req.params;
  const { message } = req.body;

  try {
    const discussion = await Discussion.findById(id);
    if (!discussion) {
      return res.status(404).json({ message: "Query not found" });
    }

    // Push reply
    discussion.replies.push({ message });
    await discussion.save();

    res.json({ message: "Reply added successfully", discussion });
  } catch (err) {
    console.error("Error adding reply:", err);
    res.status(500).json({ message: "Error adding reply" });
  }
});

module.exports = router;
