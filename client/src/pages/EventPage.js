// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { jwtDecode } from "jwt-decode";
// import { useNavigate } from "react-router-dom";

// function EventPage() {
//   const navigate = useNavigate();
//   const [events, setEvents] = useState([]);
//   const [user, setUser] = useState(null);
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     category: "Technical",
//     startDate: "",
//     endDate: "",
//     venue: ""
//   });
//   const [successMsg, setSuccessMsg] = useState("");

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return navigate("/login");

//     try {
//       const decoded = jwtDecode(token);
//       setUser(decoded);
//     } catch (err) {
//       console.error("Token decode failed:", err);
//       navigate("/login");
//     }
//   }, [navigate]);

//   useEffect(() => {
//     if (user?.role) {
//       fetchEvents(user.role);
//     }
//   }, [user]);

//   useEffect(() => {
//     if (successMsg) {
//       const timer = setTimeout(() => setSuccessMsg(""), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [successMsg]);

//   const fetchEvents = async (role) => {
//     try {
//       const token = localStorage.getItem("token");
//       const endpoint =
//         role === "club_head"
//           ? "http://localhost:5000/api/events/mine"
//           : "http://localhost:5000/api/events";
//       const res = await axios.get(endpoint, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setEvents(res.data);
//     } catch (err) {
//       console.error("Failed to fetch events:", err);
//     }
//   };

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post("http://localhost:5000/api/events/create", formData, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       setFormData({
//         title: "",
//         description: "",
//         category: "Technical",
//         startDate: "",
//         endDate: "",
//         venue: ""
//       });

//       setSuccessMsg("✅ Event created successfully and is pending approval.");
//       fetchEvents(user.role);
//     } catch (err) {
//       console.error("Event creation failed:", err);
//     }
//   };

//   const handleApprove = async (id) => {
//     try {
//       const token = localStorage.getItem("token");
//       await axios.put(
//         `http://localhost:5000/api/events/${id}/approve`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchEvents(user.role);
//     } catch (err) {
//       console.error("Approval failed", err);
//     }
//   };

//   const handleRegister = async (id) => {
//     const token = localStorage.getItem("token");
//     try {
//       const res = await axios.put(
//         `http://localhost:5000/api/events/${id}/register`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setSuccessMsg(res.data.message);
//       fetchEvents(user.role); // ✅ refresh full data
//     } catch (err) {
//       console.error("Registration failed", err);
//       setSuccessMsg(err?.response?.data?.message || "❌ Registration failed");
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center mb-4">Events</h2>

//       {/* Club Head - Create Event */}
//       {user?.role === "club_head" && (
//         <form className="mb-4" onSubmit={handleCreate}>
//           <h4>Create Event</h4>
//           <input
//             type="text"
//             placeholder="Title"
//             value={formData.title}
//             className="form-control mb-2"
//             onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//             required
//           />
//           <textarea
//             placeholder="Description"
//             value={formData.description}
//             className="form-control mb-2"
//             onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//             required
//           ></textarea>
//           <select
//             className="form-select mb-2"
//             value={formData.category}
//             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
//           >
//             <option value="Technical">Technical</option>
//             <option value="Cultural">Cultural</option>
//             <option value="Sports">Sports</option>
//           </select>
//           <input
//             type="datetime-local"
//             name="startDate"
//             className="form-control mb-2"
//             onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
//             required
//           />
//           <input
//             type="datetime-local"
//             name="endDate"
//             className="form-control mb-2"
//             onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
//             required
//           />
//           <input
//             type="text"
//             name="venue"
//             className="form-control mb-2"
//             placeholder="Enter venue"
//             value={formData.venue}
//             onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
//             required
//           />
//           <button type="submit" className="btn btn-success">Create</button>
//           {successMsg && <p className="text-success mt-3">{successMsg}</p>}
//         </form>
//       )}

//       {/* Event Cards */}
//       {events.length === 0 ? (
//         <p className="text-center">No events to show.</p>
//       ) : (
//         events.map((event) => (
//           <div key={event._id} className="card mb-3 p-3">
//             <h5>{event.title}</h5>
//             <p>{event.description}</p>
//             <p><strong>Category:</strong> {event.category}</p>
//             <p><strong>Venue:</strong> {event.venue}</p>
//             <p><strong>Start:</strong> {new Date(event.startDate).toLocaleString()}</p>
//             <p><strong>End:</strong> {new Date(event.endDate).toLocaleString()}</p>

//             {/* Show status for non-students */}
//             {user?.role !== "student" && (
//               <p><strong>Status:</strong> {event.status}</p>
//             )}

//             {/* Approve Button */}
//             {["faculty", "admin"].includes(user?.role) && event.status === "pending" && (
//               <button onClick={() => handleApprove(event._id)} className="btn btn-primary">
//                 Approve
//               </button>
//             )}

//             {/* Register or Already Registered */}
//             {user?.role === "student" && event.status === "approved" && (
//               <>
//                 {event.attendees?.some(att => att._id === user.id || att === user.id) ? (
//                   <p className="text-success">✅ Already Registered</p>
//                 ) : (
//                   <button onClick={() => handleRegister(event._id)} className="btn btn-success mt-2">
//                     Register
//                   </button>
//                 )}
//               </>
//             )}

//             {/* Show Registered User Count + List for Non-Students */}
//             {user?.role !== "student" && (
//               <div className="mt-2">
//                 <p><strong>Registered Users ({event.attendees?.length || 0}):</strong></p>
//                 {event.attendees?.length > 0 ? (
//                   <ul>
//                     {event.attendees.map((u, idx) => (
//                       <li key={idx}>
//                         {u?.name && u?.email ? `${u.name} (${u.email})` : "User info not loaded"}
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p>No registrations yet.</p>
//                 )}
//               </div>
//             )}
//           </div>
//         ))
//       )}

//       {successMsg && <p className="text-center text-primary mt-3">{successMsg}</p>}
//     </div>
//   );
// }

// export default EventPage;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { jwtDecode } from "jwt-decode";
// import { useNavigate } from "react-router-dom";

// function EventPage() {
//   const navigate = useNavigate();
//   const [events, setEvents] = useState([]);
//   const [user, setUser] = useState(null);
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     category: "Technical",
//     startDate: "",
//     endDate: "",
//     venue: ""
//   });
//   const [successMsg, setSuccessMsg] = useState("");
//   const [queries, setQueries] = useState([]);
//   const [replies, setReplies] = useState({});

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return navigate("/login");

//     try {
//       const decoded = jwtDecode(token);
//       setUser(decoded);
//     } catch (err) {
//       console.error("Token decode failed:", err);
//       navigate("/login");
//     }
//   }, [navigate]);

//   useEffect(() => {
//     if (user?.role) {
//       fetchEvents(user.role);
//       if (user.role === "club_head") {
//         fetchQueries(user.domain);
//       }
//     }
//   }, [user]);

//   useEffect(() => {
//     if (successMsg) {
//       const timer = setTimeout(() => setSuccessMsg(""), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [successMsg]);

//   const fetchEvents = async (role) => {
//     try {
//       const token = localStorage.getItem("token");
//       const endpoint =
//         role === "club_head"
//           ? "http://localhost:5000/api/events/mine"
//           : "http://localhost:5000/api/events";
//       const res = await axios.get(endpoint, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setEvents(res.data);
//     } catch (err) {
//       console.error("Failed to fetch events:", err);
//     }
//   };

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post("http://localhost:5000/api/events/create", formData, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       setFormData({
//         title: "",
//         description: "",
//         category: "Technical",
//         startDate: "",
//         endDate: "",
//         venue: ""
//       });

//       setSuccessMsg("✅ Event created successfully and is pending approval.");
//       fetchEvents(user.role);
//     } catch (err) {
//       console.error("Event creation failed:", err);
//     }
//   };

//   const handleApprove = async (id) => {
//     try {
//       const token = localStorage.getItem("token");
//       await axios.put(
//         `http://localhost:5000/api/events/${id}/approve`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchEvents(user.role);
//     } catch (err) {
//       console.error("Approval failed", err);
//     }
//   };

//   const handleRegister = async (id) => {
//     const token = localStorage.getItem("token");
//     try {
//       const res = await axios.put(
//         `http://localhost:5000/api/events/${id}/register`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setSuccessMsg(res.data.message);
//       fetchEvents(user.role);
//     } catch (err) {
//       console.error("Registration failed", err);
//       setSuccessMsg(err?.response?.data?.message || "❌ Registration failed");
//     }
//   };

//   // --------------------------
//   // 💬 Student Query Handling
//   // --------------------------
//   const fetchQueries = async (domain) => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await axios.get(`http://localhost:5000/api/discussions?category=${domain}`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setQueries(res.data);
//     } catch (err) {
//       console.error("Error fetching queries", err);
//     }
//   };

//   const handleReply = async (id) => {
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post(
//         `http://localhost:5000/api/discussions/${id}/reply`,
//         { message: replies[id] },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       alert("✅ Reply sent");
//       setReplies({ ...replies, [id]: "" });
//       fetchQueries(user.domain);
//     } catch (err) {
//       alert("❌ Reply failed");
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center mb-4">Events</h2>

//       {/* Club Head - Create Event */}
//       {user?.role === "club_head" && (
//         <form className="mb-4" onSubmit={handleCreate}>
//           <h4>Create Event</h4>
//           <input
//             type="text"
//             placeholder="Title"
//             value={formData.title}
//             className="form-control mb-2"
//             onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//             required
//           />
//           <textarea
//             placeholder="Description"
//             value={formData.description}
//             className="form-control mb-2"
//             onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//             required
//           ></textarea>
//           <select
//             className="form-select mb-2"
//             value={formData.category}
//             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
//           >
//             <option value="Technical">Technical</option>
//             <option value="Cultural">Cultural</option>
//             <option value="Sports">Sports</option>
//           </select>
//           <input
//             type="datetime-local"
//             name="startDate"
//             className="form-control mb-2"
//             onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
//             required
//           />
//           <input
//             type="datetime-local"
//             name="endDate"
//             className="form-control mb-2"
//             onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
//             required
//           />
//           <input
//             type="text"
//             name="venue"
//             className="form-control mb-2"
//             placeholder="Enter venue"
//             value={formData.venue}
//             onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
//             required
//           />
//           <button type="submit" className="btn btn-success">Create</button>
//           {successMsg && <p className="text-success mt-3">{successMsg}</p>}
//         </form>
//       )}

//       {/* Event Cards */}
//       {events.length === 0 ? (
//         <p className="text-center">No events to show.</p>
//       ) : (
//         events.map((event) => (
//           <div key={event._id} className="card mb-3 p-3">
//             <h5>{event.title}</h5>
//             <p>{event.description}</p>
//             <p><strong>Category:</strong> {event.category}</p>
//             <p><strong>Venue:</strong> {event.venue}</p>
//             <p><strong>Start:</strong> {new Date(event.startDate).toLocaleString()}</p>
//             <p><strong>End:</strong> {new Date(event.endDate).toLocaleString()}</p>

//             {user?.role !== "student" && (
//               <p><strong>Status:</strong> {event.status}</p>
//             )}

//             {["faculty", "admin"].includes(user?.role) && event.status === "pending" && (
//               <button onClick={() => handleApprove(event._id)} className="btn btn-primary">
//                 Approve
//               </button>
//             )}

//             {user?.role === "student" && event.status === "approved" && (
//               <>
//                 {event.attendees?.some(att => att._id === user.id || att === user.id) ? (
//                   <p className="text-success">✅ Already Registered</p>
//                 ) : (
//                   <button onClick={() => handleRegister(event._id)} className="btn btn-success mt-2">
//                     Register
//                   </button>
//                 )}
//               </>
//             )}

//             {user?.role !== "student" && (
//               <div className="mt-2">
//                 <p><strong>Registered Users ({event.attendees?.length || 0}):</strong></p>
//                 {event.attendees?.length > 0 ? (
//                   <ul>
//                     {event.attendees.map((u, idx) => (
//                       <li key={idx}>
//                         {u?.name && u?.email ? `${u.name} (${u.email})` : "User info not loaded"}
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p>No registrations yet.</p>
//                 )}
//               </div>
//             )}
//           </div>
//         ))
//       )}

//       {successMsg && <p className="text-center text-primary mt-3">{successMsg}</p>}

//       {/* 🔥 Student Queries Section for Club Head */}
//       {user?.role === "club_head" && (
//         <div className="mt-5">
//           <h3>📬 Student Queries - {user.domain} Domain</h3>
//           {queries.length === 0 ? (
//             <p>No queries for your domain yet.</p>
//           ) : (
//             queries.map((q) => (
//               <div key={q._id} className="card p-3 mb-3">
//                 <h5>{q.title}</h5>
//                 <p>{q.message}</p>
//                 <ul>
//                   {q.replies.map((r, i) => (
//                     <li key={i}>{r.message}</li>
//                   ))}
//                 </ul>
//                 <textarea
//                   className="form-control mb-2"
//                   placeholder="Reply..."
//                   value={replies[q._id] || ""}
//                   onChange={(e) =>
//                     setReplies({ ...replies, [q._id]: e.target.value })
//                   }
//                 />
//                 <button
//                   className="btn btn-primary btn-sm"
//                   onClick={() => handleReply(q._id)}
//                 >
//                   Send Reply
//                 </button>
//               </div>
//             ))
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default EventPage;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { jwtDecode } from "jwt-decode";
// import { useNavigate } from "react-router-dom";
// import DiscussionBoard from "./DiscussionBoard";

// function EventPage() {
//   const navigate = useNavigate();
//   const [events, setEvents] = useState([]);
//   const [user, setUser] = useState(null);
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     category: "Technical",
//     startDate: "",
//     endDate: "",
//     venue: "",
//   });
//   const [successMsg, setSuccessMsg] = useState("");
//   const [queries, setQueries] = useState([]);
//   const [replies, setReplies] = useState({});
//   const [showDiscussion, setShowDiscussion] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return navigate("/login");

//     try {
//       const decoded = jwtDecode(token);
//       setUser(decoded);
//     } catch (err) {
//       console.error("Token decode failed:", err);
//       navigate("/login");
//     }
//   }, [navigate]);

//   useEffect(() => {
//     if (user?.role) {
//       fetchEvents(user.role);
//       if (user.role === "club_head") {
//         fetchQueries(user.domain);
//       }
//     }
//   }, [user]);

//   useEffect(() => {
//     if (successMsg) {
//       const timer = setTimeout(() => setSuccessMsg(""), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [successMsg]);

//   const fetchEvents = async (role) => {
//     try {
//       const token = localStorage.getItem("token");
//       const endpoint =
//         role === "club_head"
//           ? "http://localhost:5000/api/events/mine"
//           : "http://localhost:5000/api/events";
//       const res = await axios.get(endpoint, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setEvents(res.data);
//     } catch (err) {
//       console.error("Failed to fetch events:", err);
//     }
//   };

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post("http://localhost:5000/api/events/create", formData, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setFormData({
//         title: "",
//         description: "",
//         category: "Technical",
//         startDate: "",
//         endDate: "",
//         venue: "",
//       });

//       setSuccessMsg("✅ Event created successfully and is pending approval.");
//       fetchEvents(user.role);
//     } catch (err) {
//       console.error("Event creation failed:", err);
//     }
//   };

//   const handleApprove = async (id) => {
//     try {
//       const token = localStorage.getItem("token");
//       await axios.put(
//         `http://localhost:5000/api/events/${id}/approve`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchEvents(user.role);
//     } catch (err) {
//       console.error("Approval failed", err);
//     }
//   };

//   const handleRegister = async (id) => {
//     const token = localStorage.getItem("token");
//     try {
//       const res = await axios.put(
//         `http://localhost:5000/api/events/${id}/register`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setSuccessMsg(res.data.message);
//       fetchEvents(user.role);
//     } catch (err) {
//       console.error("Registration failed", err);
//       setSuccessMsg(err?.response?.data?.message || "❌ Registration failed");
//     }
//   };

//   const fetchQueries = async (domain) => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await axios.get(`http://localhost:5000/api/discussions?category=${domain}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setQueries(res.data);
//     } catch (err) {
//       console.error("Error fetching queries", err);
//     }
//   };

//   const handleReply = async (id) => {
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post(
//         `http://localhost:5000/api/discussions/${id}/reply`,
//         { message: replies[id] },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       alert("✅ Reply sent");
//       setReplies({ ...replies, [id]: "" });
//       fetchQueries(user.domain);
//     } catch (err) {
//       alert("❌ Reply failed");
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center mb-4">Events</h2>

//       {user?.role === "club_head" && (
//         <form className="mb-4" onSubmit={handleCreate}>
//           <h4>Create Event</h4>
//           <input type="text" className="form-control mb-2" placeholder="Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
//           <textarea className="form-control mb-2" placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
//           <select className="form-select mb-2" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
//             <option value="Technical">Technical</option>
//             <option value="Cultural">Cultural</option>
//             <option value="Sports">Sports</option>
//           </select>
//           <input type="datetime-local" className="form-control mb-2" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} required />
//           <input type="datetime-local" className="form-control mb-2" value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} required />
//           <input type="text" className="form-control mb-2" placeholder="Enter venue" value={formData.venue} onChange={(e) => setFormData({ ...formData, venue: e.target.value })} required />
//           <button type="submit" className="btn btn-success">Create</button>
//           {successMsg && <p className="text-success mt-3">{successMsg}</p>}
//         </form>
//       )}

//       {events.length === 0 ? (
//         <p className="text-center">No events to show.</p>
//       ) : (
//         events.map((event) => (
//           <div key={event._id} className="card mb-3 p-3">
//             <h5>{event.title}</h5>
//             <p>{event.description}</p>
//             <p><strong>Category:</strong> {event.category}</p>
//             <p><strong>Venue:</strong> {event.venue}</p>
//             <p><strong>Start:</strong> {new Date(event.startDate).toLocaleString()}</p>
//             <p><strong>End:</strong> {new Date(event.endDate).toLocaleString()}</p>

//             {user?.role !== "student" && <p><strong>Status:</strong> {event.status}</p>}

//             {["faculty", "admin"].includes(user?.role) && event.status === "pending" && (
//               <button onClick={() => handleApprove(event._id)} className="btn btn-primary">Approve</button>
//             )}

//             {user?.role === "student" && event.status === "approved" && (
//               event.attendees?.some(att => att._id === user.id || att === user.id) ? (
//                 <p className="text-success">✅ Already Registered</p>
//               ) : (
//                 <button onClick={() => handleRegister(event._id)} className="btn btn-success mt-2">Register</button>
//               )
//             )}

//             {user?.role !== "student" && (
//               <div className="mt-2">
//                 <p><strong>Registered Users ({event.attendees?.length || 0}):</strong></p>
//                 {event.attendees?.length > 0 ? (
//                   <ul>
//                     {event.attendees.map((u, idx) => (
//                       <li key={idx}>{u?.name && u?.email ? `${u.name} (${u.email})` : "User info not loaded"}</li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p>No registrations yet.</p>
//                 )}
//               </div>
//             )}
//           </div>
//         ))
//       )}

//       {successMsg && <p className="text-center text-primary mt-3">{successMsg}</p>}

//       {user?.role === "club_head" && (
//         <div className="mt-5">
//           <h3>📬 Student Queries - {user.domain} Domain</h3>
//           {queries.length === 0 ? (
//             <p>No queries for your domain yet.</p>
//           ) : (
//             queries.map((q) => (
//               <div key={q._id} className="card p-3 mb-3">
//                 <h5>{q.title}</h5>
//                 <p>{q.message}</p>
//                 <ul>{q.replies.map((r, i) => <li key={i}>{r.message}</li>)}</ul>
//                 <textarea className="form-control mb-2" placeholder="Reply..." value={replies[q._id] || ""} onChange={(e) => setReplies({ ...replies, [q._id]: e.target.value })} />
//                 <button className="btn btn-primary btn-sm" onClick={() => handleReply(q._id)}>Send Reply</button>
//               </div>
//             ))
//           )}
//         </div>
//       )}

//       {/* Floating Ask a Question Button for Students */}
//       {user?.role === "student" && (
//         <>
//           <button style={askBtnStyle} onClick={() => setShowDiscussion(!showDiscussion)}>❓</button>
//           {showDiscussion && <DiscussionBoard onSubmit={() => setShowDiscussion(false)} />}
//         </>
//       )}
//     </div>
//   );
// }

// const askBtnStyle = {
//   position: "fixed",
//   bottom: "20px",
//   right: "20px",
//   width: "60px",
//   height: "60px",
//   borderRadius: "50%",
//   fontSize: "24px",
//   backgroundColor: "#007bff",
//   color: "white",
//   border: "none",
//   boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
//   zIndex: 1000,
// };

// export default EventPage;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import DiscussionBoard from "./DiscussionBoard";


function EventPage() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Technical",
    startDate: "",
    endDate: "",
    venue: "",
  });
  const [successMsg, setSuccessMsg] = useState("");
  const [queries, setQueries] = useState([]);
  const [replies, setReplies] = useState({});
  const [showDiscussion, setShowDiscussion] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    try {
      const decoded = jwtDecode(token);
      setUser(decoded);
    } catch (err) {
      console.error("Token decode failed:", err);
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    if (user?.role) {
      fetchEvents(user.role);
      if (user.role === "club_head") {
        fetchQueries(user.domain);
      }
    }
  }, [user]);

  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  const fetchEvents = async (role) => {
    try {
      const token = localStorage.getItem("token");
      const endpoint =
        role === "club_head"
          ? "http://localhost:5000/api/events/mine"
          : "http://localhost:5000/api/events";
      const res = await axios.get(endpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEvents(res.data);
    } catch (err) {
      console.error("Failed to fetch events:", err);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/events/create", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setFormData({
        title: "",
        description: "",
        category: "Technical",
        startDate: "",
        endDate: "",
        venue: "",
      });

      setSuccessMsg("✅ Event created successfully and is pending approval.");
      fetchEvents(user.role);
    } catch (err) {
      console.error("Event creation failed:", err);
    }
  };

  const handleApprove = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/events/${id}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchEvents(user.role);
    } catch (err) {
      console.error("Approval failed", err);
    }
  };

  const handleRegister = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.put(
        `http://localhost:5000/api/events/${id}/register`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccessMsg(res.data.message);
      fetchEvents(user.role);
    } catch (err) {
      console.error("Registration failed", err);
      setSuccessMsg(err?.response?.data?.message || "❌ Registration failed");
    }
  };

  const fetchQueries = async (domain) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5000/api/discussions?category=${domain}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setQueries(res.data);
    } catch (err) {
      console.error("Error fetching queries", err);
    }
  };


  const handleReply = async (id) => {
  try {
    const token = localStorage.getItem("token");
    await axios.put(
      `http://localhost:5000/api/discussions/${id}/reply`,
      { message: replies[id] },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("✅ Reply sent");
    setReplies({ ...replies, [id]: "" });
    fetchQueries(user.domain);
  } catch (err) {
    console.error("Reply error:", err?.response?.data || err.message);
    alert("❌ Reply failed");
  }
};


  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Events</h2>

      {/* Club Head Event Creation */}
      {user?.role === "club_head" && (
        <form className="mb-4" onSubmit={handleCreate}>
          <h4>Create Event</h4>
          <input type="text" className="form-control mb-2" placeholder="Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
          <textarea className="form-control mb-2" placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
          <select className="form-select mb-2" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
            <option value="Technical">Technical</option>
            <option value="Cultural">Cultural</option>
            <option value="Sports">Sports</option>
          </select>
          <input type="datetime-local" className="form-control mb-2" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} required />
          <input type="datetime-local" className="form-control mb-2" value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} required />
          <input type="text" className="form-control mb-2" placeholder="Enter venue" value={formData.venue} onChange={(e) => setFormData({ ...formData, venue: e.target.value })} required />
          <button type="submit" className="btn btn-success">Create</button>
          {successMsg && <p className="text-success mt-3">{successMsg}</p>}
        </form>
      )}

      {/* Events Display */}
      {events.length === 0 ? (
        <p className="text-center">No events to show.</p>
      ) : (
        events.map((event) => (
          <div key={event._id} className="card mb-3 p-3">
            <h5>{event.title}</h5>
            <p>{event.description}</p>
            <p><strong>Category:</strong> {event.category}</p>
            <p><strong>Venue:</strong> {event.venue}</p>
            <p><strong>Start:</strong> {new Date(event.startDate).toLocaleString()}</p>
            <p><strong>End:</strong> {new Date(event.endDate).toLocaleString()}</p>

            {user?.role !== "student" && <p><strong>Status:</strong> {event.status}</p>}

            {["faculty", "admin"].includes(user?.role) && event.status === "pending" && (
              <button onClick={() => handleApprove(event._id)} className="btn btn-primary">Approve</button>
            )}

            {user?.role === "student" && event.status === "approved" && (
              event.attendees?.some(att => att._id === user.id || att === user.id) ? (
                <p className="text-success">✅ Already Registered</p>
              ) : (
                <button onClick={() => handleRegister(event._id)} className="btn btn-success mt-2">Register</button>
              )
            )}

            {user?.role !== "student" && (
              <div className="mt-2">
                <p><strong>Registered Users ({event.attendees?.length || 0}):</strong></p>
                {event.attendees?.length > 0 ? (
                  <ul>
                    {event.attendees.map((u, idx) => (
                      <li key={idx}>{u?.name && u?.email ? `${u.name} (${u.email})` : "User info not loaded"}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No registrations yet.</p>
                )}
              </div>
            )}
          </div>
        ))
      )}

      {successMsg && <p className="text-center text-primary mt-3">{successMsg}</p>}

      {/* Club Head View Queries */}
      {user?.role === "club_head" && (
        <div className="mt-5">
          <h3>📬 Student Queries - {user.domain} Domain</h3>
          {queries.length === 0 ? (
            <p>No queries for your domain yet.</p>
          ) : (
            queries.map((q) => (
              <div key={q._id} className="card p-3 mb-3">
                <h5>{q.title}</h5>
                <p>{q.message}</p>
                <ul>{q.replies.map((r, i) => <li key={i}>{r.message}</li>)}</ul>
                <textarea className="form-control mb-2" placeholder="Reply..." value={replies[q._id] || ""} onChange={(e) => setReplies({ ...replies, [q._id]: e.target.value })} />
                <button className="btn btn-primary btn-sm" onClick={() => handleReply(q._id)}>Send Reply</button>
              </div>
            ))
          )}
        </div>
      )}

      {/* Floating Ask a Question Button for Students */}
      {user?.role === "student" && (
        <>
          <button style={askBtnStyle} onClick={() => setShowDiscussion(!showDiscussion)}>❓</button>
          {showDiscussion && <DiscussionBoard onSubmit={() => setShowDiscussion(false)} />}
        </>
      )}
    </div>
  );
}

const askBtnStyle = {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  width: "60px",
  height: "60px",
  borderRadius: "50%",
  fontSize: "24px",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
  zIndex: 1000,
};

export default EventPage;
