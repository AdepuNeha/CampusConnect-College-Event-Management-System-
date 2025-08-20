// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { jwtDecode } from "jwt-decode";
// import { useNavigate } from "react-router-dom";

// function DiscussionBoard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [discussions, setDiscussions] = useState([]);
//   const [question, setQuestion] = useState({ title: "", message: "", category: "Technical" });
//   const [showModal, setShowModal] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return navigate("/login");

//     try {
//       const decoded = jwtDecode(token);
//       setUser(decoded);
//       fetchDiscussions();
//     } catch (err) {
//       console.error("Token decode failed:", err);
//       navigate("/login");
//     }
//   }, [navigate]);

//   const fetchDiscussions = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await axios.get("http://localhost:5000/api/discussions", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setDiscussions(res.data);
//     } catch (err) {
//       console.error("Error fetching discussions:", err);
//     }
//   };

//   const postQuestion = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post("http://localhost:5000/api/discussions/create", question, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setQuestion({ title: "", message: "", category: "Technical" });
//       setShowModal(false);
//       fetchDiscussions();
//     } catch (err) {
//       console.error("Error posting question:", err);
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center">🗨️ Discussion Board</h2>

//       {user?.role === "student" && (
//         <button
//           onClick={() => setShowModal(true)}
//           className="btn btn-primary"
//           style={{
//             position: "fixed",
//             bottom: "30px",
//             right: "30px",
//             borderRadius: "50%",
//             width: "60px",
//             height: "60px",
//             fontSize: "24px"
//           }}
//         >
//           ❓
//         </button>
//       )}

//       {/* Modal */}
//       {showModal && (
//         <div className="modal show d-block" style={{ backgroundColor: "#000000a1" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Ask a Question</h5>
//                 <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
//               </div>
//               <div className="modal-body">
//                 <input
//                   type="text"
//                   className="form-control mb-2"
//                   placeholder="Title"
//                   value={question.title}
//                   onChange={(e) => setQuestion({ ...question, title: e.target.value })}
//                 />
//                 <textarea
//                   className="form-control mb-2"
//                   placeholder="Your question"
//                   value={question.message}
//                   onChange={(e) => setQuestion({ ...question, message: e.target.value })}
//                 ></textarea>
//                 <select
//                   className="form-select"
//                   value={question.category}
//                   onChange={(e) => setQuestion({ ...question, category: e.target.value })}
//                 >
//                   <option value="Technical">Technical</option>
//                   <option value="Cultural">Cultural</option>
//                   <option value="Sports">Sports</option>
//                 </select>
//               </div>
//               <div className="modal-footer">
//                 <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
//                   Cancel
//                 </button>
//                 <button className="btn btn-success" onClick={postQuestion}>
//                   Post
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Discussions */}
//       <div className="mt-4">
//         {discussions.map((disc, i) => (
//           <div key={i} className="card p-3 mb-3">
//             <h5>{disc.title}</h5>
//             <p><strong>Category:</strong> {disc.category}</p>
//             <p>{disc.message}</p>
//             <div className="mt-2">
//               <strong>Replies:</strong>
//               <ul>
//                 {disc.replies.length > 0 ? (
//                   disc.replies.map((r, idx) => <li key={idx}>{r.message}</li>)
//                 ) : (
//                   <li>No replies yet.</li>
//                 )}
//               </ul>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default DiscussionBoard;

// import React, { useState } from "react";
// import axios from "axios";

// const DiscussionBoard = ({ onSubmit }) => {
//   const [question, setQuestion] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!question.trim()) return;

//     try {
//       await axios.post("/api/discussions", { question });
//       setQuestion("");
//       if (onSubmit) onSubmit(); // refresh questions
//     } catch (error) {
//       console.error("Error submitting question:", error);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={styles.popup}>
//       <textarea
//         placeholder="Ask your question..."
//         value={question}
//         onChange={(e) => setQuestion(e.target.value)}
//         rows={3}
//         style={styles.textarea}
//       />
//       <button type="submit" style={styles.button}>Submit</button>
//     </form>
//   );
// };

// const styles = {
//   popup: {
//     position: "fixed",
//     bottom: "90px",
//     right: "20px",
//     backgroundColor: "#fff",
//     padding: "10px",
//     borderRadius: "8px",
//     boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
//     zIndex: 1001,
//   },
//   textarea: {
//     width: "300px",
//     resize: "none",
//     padding: "8px",
//     marginBottom: "8px",
//   },
//   button: {
//     backgroundColor: "#007bff",
//     color: "#fff",
//     border: "none",
//     padding: "8px 16px",
//     cursor: "pointer",
//     borderRadius: "4px",
//   },
// };

// export default DiscussionBoard;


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
// client/src/components/DiscussionBoard.js

// import React, { useState } from "react";
// import axios from "axios";

// const DiscussionBoard = ({ onSubmit }) => {
//   const [question, setQuestion] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!question.trim()) return;

//     try {
//       await axios.post("http://localhost:5000/api/discussions", {
//         title: "Student Query",
//         message: question,
//         category: "Technical", // Or dynamically set category if needed
//       });
//       setQuestion("");
//       alert("✅ Your query has been submitted to the club head.");
//       if (onSubmit) onSubmit(); // closes popup
//     } catch (error) {
//       console.error("Error submitting question:", error);
//       alert("❌ Failed to submit your query.");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={styles.popup}>
//       <textarea
//         placeholder="Ask your question..."
//         value={question}
//         onChange={(e) => setQuestion(e.target.value)}
//         rows={3}
//         style={styles.textarea}
//       />
//       <button type="submit" style={styles.button}>Submit</button>
//     </form>
//   );
// };

// const styles = {
//   popup: {
//     position: "fixed",
//     bottom: "90px",
//     right: "20px",
//     backgroundColor: "#fff",
//     padding: "10px",
//     borderRadius: "8px",
//     boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
//     zIndex: 1001,
//   },
//   textarea: {
//     width: "300px",
//     resize: "none",
//     padding: "8px",
//     marginBottom: "8px",
//   },
//   button: {
//     backgroundColor: "#007bff",
//     color: "#fff",
//     border: "none",
//     padding: "8px 16px",
//     cursor: "pointer",
//     borderRadius: "4px",
//   },
// };

// export default DiscussionBoard;

import React, { useState, useEffect } from "react";
import axios from "axios";

const DiscussionBoard = ({ onSubmit }) => {
  const [question, setQuestion] = useState("");
  const [discussions, setDiscussions] = useState([]);

  // Submit student question
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    try {
      await axios.post("http://localhost:5000/api/discussions", {
        title: "Student Query",
        message: question,
        category: "Technical", // optional: set dynamically if needed
      });

      alert("✅ Your query has been submitted to the club head.");
      setQuestion("");
      fetchDiscussions(); // reload after submitting
      if (onSubmit) onSubmit();
    } catch (error) {
      console.error("Error submitting question:", error);
      alert("❌ Failed to submit your query.");
    }
  };

  // Fetch all discussions
  const fetchDiscussions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/discussions");
      setDiscussions(res.data);
    } catch (err) {
      console.error("Error fetching discussions", err);
    }
  };

  useEffect(() => {
    fetchDiscussions();
  }, []);

  return (
    <div style={styles.popup}>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Ask your question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={3}
          style={styles.textarea}
        />
        <button type="submit" style={styles.button}>Submit</button>
      </form>

      {/* Display previous questions and replies */}
      {discussions.map((q) => (
        <div key={q._id} style={styles.discussionBox}>
          <p><strong>Q:</strong> {q.message}</p>
          {q.replies && q.replies.length > 0 ? (
            <div>
              {q.replies.map((r, i) => (
                <p key={i} style={{ marginLeft: 10 }}>
                  <strong>Reply:</strong> {r.message}
                </p>
              ))}
            </div>
          ) : (
            <p style={{ marginLeft: 10, color: "gray" }}>No reply yet.</p>
          )}
        </div>
      ))}
    </div>
  );
};

const styles = {
  popup: {
    position: "fixed",
    bottom: "90px",
    right: "20px",
    backgroundColor: "#fff",
    padding: "10px",
    borderRadius: "8px",
    boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
    zIndex: 1001,
    maxWidth: "350px",
    overflowY: "auto",
    maxHeight: "80vh",
  },
  textarea: {
    width: "100%",
    resize: "none",
    padding: "8px",
    marginBottom: "8px",
  },
  button: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    cursor: "pointer",
    borderRadius: "4px",
    width: "100%",
  },
  discussionBox: {
    border: "1px solid #ccc",
    padding: "8px",
    borderRadius: "6px",
    marginTop: "10px",
  },
};

export default DiscussionBoard;
