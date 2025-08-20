// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Bar, Pie } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   Tooltip,
//   Legend,
// } from "chart.js";

// ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

// function AdminDashboard() {
//   const [user, setUser] = useState(null);
//   const [allEvents, setAllEvents] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [metrics, setMetrics] = useState({
//     userCount: 0,
//     mostActiveClubsByCategory: [],
//     topVenues: []
//   });
//   const [processingIds, setProcessingIds] = useState(new Set());
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = JSON.parse(localStorage.getItem("user"));
//     if (!storedUser || (storedUser.role !== "admin" && storedUser.role !== "faculty")) {
//       navigate("/login");
//     } else {
//       setUser(storedUser);
//     }
//   }, [navigate]);

//   useEffect(() => {
//     if (user) {
//       fetchAllEvents();
//       if (user.role === "admin") fetchMetrics();
//     }
//   }, [user]);

//   const fetchAllEvents = async () => {
//     const token = localStorage.getItem("token");
//     setLoading(true);
//     try {
//       const res = await axios.get("http://localhost:5000/api/events/all", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setAllEvents(res.data);
//     } catch (err) {
//       console.error("Error fetching all events:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchMetrics = async () => {
//     const token = localStorage.getItem("token");
//     try {
//       const res = await axios.get("http://localhost:5000/api/admin/metrics", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setMetrics(res.data);
//     } catch (err) {
//       console.error("Error fetching metrics:", err);
//     }
//   };

//   const toggleProcessing = (id, isProcessing) => {
//     setProcessingIds((prev) => {
//       const newSet = new Set(prev);
//       isProcessing ? newSet.add(id) : newSet.delete(id);
//       return newSet;
//     });
//   };

//   const handleApprove = async (id) => {
//     const token = localStorage.getItem("token");
//     if (!token || processingIds.has(id)) return;

//     toggleProcessing(id, true);
//     try {
//       await axios.put(`http://localhost:5000/api/events/${id}/approve`, {}, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       await fetchAllEvents();
//     } catch (err) {
//       console.error("Approval failed:", err);
//     } finally {
//       toggleProcessing(id, false);
//     }
//   };

//   const handleReject = async (id) => {
//     const token = localStorage.getItem("token");
//     if (!token || processingIds.has(id)) return;

//     toggleProcessing(id, true);
//     try {
//       await axios.put(`http://localhost:5000/api/events/${id}/reject`, {}, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       await fetchAllEvents();
//     } catch (err) {
//       console.error("Rejection failed:", err);
//     } finally {
//       toggleProcessing(id, false);
//     }
//   };

//   const pending = allEvents.filter((e) => e.status === "pending");
//   const approved = allEvents.filter((e) => e.status === "approved");
//   const rejected = allEvents.filter((e) => e.status === "rejected");

//   const renderEventCard = (event, bgClass = "") => (
//     <div key={event._id} className={`card p-3 mb-3 ${bgClass}`}>
//       <h5>{event.title}</h5>
//       <p>{event.description}</p>
//       <p><strong>Start:</strong> {new Date(event.startDate).toLocaleString()}</p>
//       <p><strong>End:</strong> {new Date(event.endDate).toLocaleString()}</p>
//       <p><strong>Venue:</strong> {event.venue}</p>
//       {event.status === "pending" && (
//         <>
//           <button className="btn btn-success me-2" onClick={() => handleApprove(event._id)} disabled={processingIds.has(event._id)}>Approve</button>
//           <button className="btn btn-danger" onClick={() => handleReject(event._id)} disabled={processingIds.has(event._id)}>Reject</button>
//         </>
//       )}
//     </div>
//   );

//   if (!user) return null;

//   return (
//     <div className="container mt-4">
//       <h2 className="mb-4 text-center">{user.role === "admin" ? "Admin" : "Faculty"} Dashboard</h2>

//       {/* Admin-only metrics */}
//       {user.role === "admin" && (
//         <div className="row">
//           <div className="col-md-4 mb-4">
//             <div className="card text-center shadow-sm">
//               <div className="card-body">
//                 <h5 className="card-title">Total Users</h5>
//                 <p className="card-text fs-3 fw-bold">{metrics.userCount}</p>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-4 mb-4">
//             <div className="card shadow-sm p-3">
//               <h5 className="text-center mb-3">Most Active Categories</h5>
//               <div style={{ height: "250px" }}>
//                 <Bar
//                   data={{
//                     labels: metrics.mostActiveClubsByCategory.map((cat) => cat.category),
//                     datasets: [{
//                       label: "Approved Events",
//                       data: metrics.mostActiveClubsByCategory.map((cat) => cat.count),
//                       backgroundColor: "rgba(153, 102, 255, 0.6)",
//                     }],
//                   }}
//                   options={{
//                     responsive: true,
//                     maintainAspectRatio: false,
//                     plugins: { legend: { display: false } }
//                   }}
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="col-md-4 mb-4">
//             <div className="card shadow-sm p-3">
//               <h5 className="text-center mb-3">Top Venues</h5>
//               <div style={{ height: "250px" }}>
//                 <Pie
//                   data={{
//                     labels: metrics.topVenues.map((venue) => venue.venue),
//                     datasets: [{
//                       data: metrics.topVenues.map((venue) => venue.count),
//                       backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF"],
//                     }],
//                   }}
//                   options={{
//                     responsive: true,
//                     maintainAspectRatio: false,
//                     plugins: { legend: { position: "bottom" } }
//                   }}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {loading && <p>Loading events...</p>}

//       <h4 className="mt-4">Pending Events</h4>
//       {pending.length === 0 ? <p>No pending events.</p> : pending.map((event) => renderEventCard(event))}

//       <h4 className="mt-4">Approved Events</h4>
//       {approved.length === 0 ? <p>No approved events yet.</p> : approved.map((event) => renderEventCard(event, "bg-light"))}

//       <h4 className="mt-4">Rejected Events</h4>
//       {rejected.length === 0 ? <p>No rejected events.</p> : rejected.map((event) => renderEventCard(event, "bg-warning"))}
//     </div>
//   );
// }

// export default AdminDashboard;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [allEvents, setAllEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [metrics, setMetrics] = useState({
    userCount: 0,
    mostActiveClubsByCategory: [],
    topVenues: []
  });
  const [processingIds, setProcessingIds] = useState(new Set());
  const [discussions, setDiscussions] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser || (storedUser.role !== "admin" && storedUser.role !== "faculty")) {
      navigate("/login");
    } else {
      setUser(storedUser);
    }
  }, [navigate]);

  useEffect(() => {
    if (user) {
      fetchAllEvents();
      fetchDiscussions();
      if (user.role === "admin") fetchMetrics();
    }
  }, [user]);

  const fetchAllEvents = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/events/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAllEvents(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMetrics = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/metrics", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMetrics(res.data);
    } catch (err) {
      console.error("Error fetching metrics:", err);
    }
  };

  const fetchDiscussions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/discussions", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDiscussions(res.data);
    } catch (err) {
      console.error("Error fetching discussions:", err);
    }
  };

  // const handleDeleteDiscussion = async (id) => {
  //   try {
  //     await axios.delete(`http://localhost:5000/api/discussions/${id}`, {
  //       headers: { Authorization: `Bearer ${token}` },
  //     });
  //     setDiscussions(discussions.filter((d) => d._id !== id));
  //   } catch (err) {
  //     console.error("Error deleting discussion:", err);
  //   }
  // };

  const toggleProcessing = (id, isProcessing) => {
    setProcessingIds((prev) => {
      const newSet = new Set(prev);
      isProcessing ? newSet.add(id) : newSet.delete(id);
      return newSet;
    });
  };

  const handleApprove = async (id) => {
    if (!token || processingIds.has(id)) return;
    toggleProcessing(id, true);
    try {
      await axios.put(`http://localhost:5000/api/events/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchAllEvents();
    } catch (err) {
      console.error("Approval failed:", err);
    } finally {
      toggleProcessing(id, false);
    }
  };

  const handleReject = async (id) => {
    if (!token || processingIds.has(id)) return;
    toggleProcessing(id, true);
    try {
      await axios.put(`http://localhost:5000/api/events/${id}/reject`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchAllEvents();
    } catch (err) {
      console.error("Rejection failed:", err);
    } finally {
      toggleProcessing(id, false);
    }
  };

  const pending = allEvents.filter((e) => e.status === "pending");
  const approved = allEvents.filter((e) => e.status === "approved");
  const rejected = allEvents.filter((e) => e.status === "rejected");

  const renderEventCard = (event, bgClass = "") => (
    <div key={event._id} className={`card p-3 mb-3 ${bgClass}`}>
      <h5>{event.title}</h5>
      <p>{event.description}</p>
      <p><strong>Start:</strong> {new Date(event.startDate).toLocaleString()}</p>
      <p><strong>End:</strong> {new Date(event.endDate).toLocaleString()}</p>
      <p><strong>Venue:</strong> {event.venue}</p>
      {event.status === "pending" && (
        <>
          <button className="btn btn-success me-2" onClick={() => handleApprove(event._id)} disabled={processingIds.has(event._id)}>Approve</button>
          <button className="btn btn-danger" onClick={() => handleReject(event._id)} disabled={processingIds.has(event._id)}>Reject</button>
        </>
      )}
    </div>
  );

  if (!user) return null;

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">{user.role === "admin" ? "Admin" : "Faculty"} Dashboard</h2>

      {/* 📊 Admin-only Charts and Metrics */}
      {user.role === "admin" && (
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Total Users</h5>
                <p className="card-text fs-3 fw-bold">{metrics.userCount}</p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm p-3">
              <h5 className="text-center mb-3">Most Active Categories</h5>
              <div style={{ height: "250px" }}>
                <Bar
                  data={{
                    labels: metrics.mostActiveClubsByCategory.map((cat) => cat.category),
                    datasets: [{
                      label: "Approved Events",
                      data: metrics.mostActiveClubsByCategory.map((cat) => cat.count),
                      backgroundColor: "rgba(153, 102, 255, 0.6)",
                    }],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } }
                  }}
                />
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm p-3">
              <h5 className="text-center mb-3">Top Venues</h5>
              <div style={{ height: "250px" }}>
                <Pie
                  data={{
                    labels: metrics.topVenues.map((venue) => venue.venue),
                    datasets: [{
                      data: metrics.topVenues.map((venue) => venue.count),
                      backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF"],
                    }],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: "bottom" } }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

    

      {loading && <p>Loading events...</p>}

      {/* ✅ Event Approvals */}
      <h4 className="mt-4">Pending Events</h4>
      {pending.length === 0 ? <p>No pending events.</p> : pending.map((event) => renderEventCard(event))}

      <h4 className="mt-4">Approved Events</h4>
      {approved.length === 0 ? <p>No approved events yet.</p> : approved.map((event) => renderEventCard(event, "bg-light"))}

      <h4 className="mt-4">Rejected Events</h4>
      {rejected.length === 0 ? <p>No rejected events.</p> : rejected.map((event) => renderEventCard(event, "bg-warning"))}
    </div>
  );
}

export default AdminDashboard;

