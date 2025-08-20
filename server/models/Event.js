// const mongoose = require("mongoose");

// const EventSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true
//   },
//   description: String,
//   category: String,
//   createdBy: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   },
//   startDate: {
//     type: Date,
//     required: true
//   },
//   endDate: {
//     type: Date,
//     required: true
//   },
//   venue: {
//     type: String,
//     required: true
//   },
//   posterUrl: String,
//   status: {
//     type: String,
//     enum: ["pending", "approved", "rejected"],
//     default: "pending"
//   },

//   // ✅ Check this block
//   attendees: [
//     {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User"
//     }
//   ]
// }, {
//   timestamps: true
// });

// module.exports = mongoose.model("Event", EventSchema);

// const mongoose = require("mongoose");

// const EventSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true
//   },
//   description: String,
//   category: String,
//   createdBy: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   },
//   startDate: {
//     type: Date,
//     required: true
//   },
//   endDate: {
//     type: Date,
//     required: true
//   },
//   venue: {
//     type: String,
//     required: true
//   },
//   posterUrl: String,
//   status: {
//     type: String,
//     enum: ["pending", "approved", "rejected"],
//     default: "pending"
//   },

//   // ✅ Embedded attendees with name/email
//   attendees: [
//     {
//       name: {
//         type: String,
//         required: true
//       },
//       email: {
//         type: String,
//         required: true
//       },
//       registeredAt: {
//         type: Date,
//         default: Date.now
//       }
//     }
//   ]
// }, {
//   timestamps: true
// });

// module.exports = mongoose.model("Event", EventSchema);

// const mongoose = require("mongoose");

// const EventSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true
//   },
//   description: String,
//   category: String,

//   createdBy: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   },

//   startDate: {
//     type: Date,
//     required: true
//   },
//   endDate: {
//     type: Date,
//     required: true
//   },

//   venue: {
//     type: String,
//     required: true
//   },

//   posterUrl: String,

//   status: {
//     type: String,
//     enum: ["pending", "approved", "rejected"],
//     default: "pending"
//   },

//   // ✅ Attendee info: name + email
//   attendees: [
//     {
//       name: {
//         type: String,
//         required: true
//       },
//       email: {
//         type: String,
//         required: true
//       },
//       registeredAt: {
//         type: Date,
//         default: Date.now
//       }
//     }
//   ]
// }, {
//   timestamps: true
// });

// module.exports = mongoose.model("Event", EventSchema);
//---------------------------------------------------

const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  category: String,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  venue: {
    type: String,
    required: true
  },
  posterUrl: String,
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },

  // ✅ Attendees: reference to User model
  attendees: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ]
}, {
  timestamps: true // ✅ createdAt and updatedAt will be automatically handled
});

module.exports = mongoose.model("Event", EventSchema);
