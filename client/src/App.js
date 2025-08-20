// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import EventPage from "./pages/EventPage"; // ✅ Event list page
// import AdminDashboard from "./pages/AdminDashboard";




// function App() {
//   return (
//     <Router>
       
//       <div className="container mt-4">
//         <Routes>
//           <Route path="/" element={<Register />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/events" element={<EventPage />} />
//           {/* <Route path="/pendingevents" element={<PendingEvents />} /> */}
//           <Route path="/admin-dashboard" element={<AdminDashboard />} />


//           {/* ✅ Fallback route */}
//           <Route path="*" element={<h2>404 - Page Not Found</h2>} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import EventPage from "./pages/EventPage";
import AdminDashboard from "./pages/AdminDashboard";
//import StudentDashboard from "./pages/StudentDashboard";
//import ClubHeadDashboard from "./pages/ClubHeadDashboard";
import DiscussionBoard from "./pages/DiscussionBoard";

function App() {
  return (
    <Router>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/events" element={<EventPage />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          {/* <Route path="/student-dashboard" element={<StudentDashboard />} /> */}
          {/* <Route path="/club-head-dashboard" element={<ClubHeadDashboard />} /> */}
          <Route path="/discussions" element={<DiscussionBoard />} />

          <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
