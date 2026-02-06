// import { useState } from "react";
// import axios from "axios";
// import { BrowserRouter, useNavigate } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     CompanyDB: "",
//     UserName: "",
//     Password: "",
//   });
//   const [sessionId, setSessionId] = useState(null);
//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleLogin = async (e) => {
    
//     e.preventDefault();
//     setMessage("⏳ Logging in...");
   
//     try {
//       const response = await axios.post(
//         "https://192.168.0.32:50000/b1s/v2/Login",
//         {
//           CompanyDB: form.CompanyDB,
//           UserName: form.UserName,
//           Password: form.Password,
//         },
//         {
//           headers: { "Content-Type": "application/json" },
//           withCredentials: true,
//         }
//       );
//       setSessionId(response.data.SessionId);
//       setMessage("✅ Logged in successfully");
//        navigate("/Home");
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       setMessage("❌ Login failed");
//     }
  
//   };
   
     
  
//   return (
//     <div style={{ maxWidth: "400px", margin: "2rem auto" }}>
//       <h2>Login to SAP</h2>

//       <form
//         onSubmit={handleLogin}
//         style={{ display: "flex", flexDirection: "column", gap: "10px" }}
//       >
//         <input
//           type="text"
//           name="CompanyDB"
//           placeholder="CompanyDB"
//           value={form.CompanyDB}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="text"
//           name="UserName"
//           placeholder="Username"
//           value={form.UserName}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="password"
//           name="Password"
//           placeholder="Password"
//           value={form.Password}
//           onChange={handleChange}
//           required
//         />
//         <button type="submit">Login</button>
//       </form>

//       <p>{message}</p>

//       {sessionId && (
//         <div>
//           <strong>Session ID:</strong>
//           <p style={{ wordBreak: "break-all" }}>{sessionId}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Login;