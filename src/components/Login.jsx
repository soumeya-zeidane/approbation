import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginToSAP } from "../api/auth"; 
import './Login.css';
import data from '../assets/database.png';
import lock from '../assets/lock.png';
import user from '../assets/user.png';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    CompanyDB: "",
    UserName: "",
    Password: "",
  });
  const [sessionId, setSessionId] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("⏳ Logging in...");

    try {
      const data = await loginToSAP(form); 
      setSessionId(data.SessionId);
      setMessage("✅ Logged in successfully");
      navigate("/dashboard");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage("❌ Login failed");
    }
  };

  return (
    <div className="container">
    <div className="header">
     <div className="text">Se Connecter à SAP</div>
    </div>
      <form
        onSubmit={handleLogin}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
    <div className="inputs">
          <div className="input">
            <input
              type="text"
              name="CompanyDB"
              placeholder="Base de données"
              value={form.CompanyDB}
              onChange={handleChange}
              required
            />
             <img src={data}alt="" className="input-icon"/>
          </div>
          <div className="input">
              <img src=""alt=""/>
              <input
                type="text"
                name="UserName"
                placeholder="Nom d'utilisateur"
                value={form.UserName}
                onChange={handleChange}
                required
              />
              
             <img src={user}alt="" className="input-icon"/>
          </div>
          <div className="input">
            <img src=""alt=""/>
              <input
                type="password"
                name="Password"
                placeholder="Mot de passe"
                value={form.Password}
                onChange={handleChange}
                required
              />
              
             <img src={lock}alt="" className="input-icon"/>
          </div>
    </div>
      <div className="submit-container">
        <button  className="submit" type="submit">Login</button>
          <p>{message}</p>
      </div>
      </form>
      {sessionId && (
        <div>
          <strong>Session ID:</strong>
          <p style={{ wordBreak: "break-all" }}>{sessionId}</p>
        </div>
      )}
    </div>
  );
}

export default Login;
