// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", formData);

//       const { token, user } = res.data;

//       if (!token || !user?.role) {
//         setError("Login failed: missing token or role");
//         return;
//       }

//       // ✅ Store token and role
//       localStorage.setItem("token", token);

//       localStorage.setItem("user", JSON.stringify(user));
//       // ✅ Redirect based on role
//       if (user.role === "student") navigate("/events");
//       else if (user.role === "clubhead") navigate("/myevents");
//       else if (user.role === "faculty" || user.role === "admin") navigate("/admin-dashboard");
//       else navigate("/dashboard"); // fallback
//     } catch (err) {
//       setError(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="col-md-6 offset-md-3 mt-5">
//       <h2>Login</h2>
//       {error && <div className="alert alert-danger">{error}</div>}
//       <form onSubmit={handleSubmit}>
//         <div className="mb-3">
//           <label>Email</label>
//           <input
//             type="email"
//             name="email"
//             className="form-control"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="mb-3">
//           <label>Password</label>
//           <input
//             type="password"
//             name="password"
//             className="form-control"
//             value={formData.password}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <button className="btn btn-primary w-100" type="submit">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Login;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);

      const { token, user } = res.data;

      if (!token || !user?.role) {
        setError("Login failed: missing token or role");
        return;
      }

      // ✅ Save to localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      const role = user.role;

      // ✅ Redirect based on role
      if (role === "student") {
        // navigate("/student-dashboard");
        navigate("/events");
      } else if (role === "club_head") {
        // navigate("/club-head-dashboard");
        navigate("/events");
      } else if (role === "admin" || role === "faculty") {
        navigate("/admin-dashboard");
      } else {
        navigate("/dashboard"); // fallback
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="col-md-6 offset-md-3 mt-5">
      <h2>Login</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <button className="btn btn-primary w-100" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
