import api from "./api";

export const loginToSAP = async ({ CompanyDB, UserName, Password }) => {
  const response = await api.post("https://192.168.0.32:50000/b1s/v2/Login", {
    CompanyDB,
    UserName,
    Password,
  });
    // Vérifie si le token existe dans la réponse
  const SessionId = response.data.SessionId; // ou response.data.data.token selon ton backend
  if (!SessionId) throw new Error("session id  manquant !");
  
  // Stocke le token
  localStorage.setItem("SessionId", SessionId);
  console.log(SessionId);
  return response.data;
};

export const logout=async()=>{  
  const SessionId = localStorage.getItem("SessionId");
   console.log("SessionId envoyé :", SessionId);
  const response = await api.post("https://192.168.0.32:50000/b1s/v2/Logout",null, {
    headers: { 
      "SessionId": SessionId,         
      "Content-Type": "application/json" 
    }
  });

  localStorage.removeItem("SessionId");
  return response.data;
};

