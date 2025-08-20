
import React, { useEffect, useState } from "react";
import axios from "axios";

function PendingEvents() {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://localhost:5000/api/events", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const pending = res.data.filter((event) => event.status === "pending");
      setEvents(pending);
    } catch (err) {
      console.error("Failed to fetch pending events", err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleAction = async (id, action) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(`http://localhost:5000/api/events/${id}/${action}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchEvents(); // 🔁 Refresh list
    } catch (err) {
      console.error(`Failed to ${action} event`, err);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Pending Events</h2>
      {events.length === 0 ? (
        <p>No pending events.</p>
      ) : (
        events.map((event) => (
          <div key={event._id} className="card mb-3 p-3">
            <h5>{event.title}</h5>
            <p>{event.description}</p>
            <p><strong>Status:</strong> {event.status}</p>

            <button
              onClick={() => handleAction(event._id, "approve")}
              className="btn btn-success me-2"
            >
              Approve
            </button>
            <button
              onClick={() => handleAction(event._id, "reject")}
              className="btn btn-danger"
            >
              Reject
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default PendingEvents;
