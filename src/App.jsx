import { Routes, Route ,useLocation} from "react-router-dom";
//import Home from "./Home";
import Login from "./components/Login";
import Details from "./components/Details";

import Approuver from "./components/Approuver";
import Navbar from "./components/navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Dashboard from "./components/Dashboard";
import React, { useState } from "react";
import Layout from "./components/Layout";
//import Login from "./Login"
function App() {
      
  return (
    <div>
    <div>
      
      
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
      <div>
      <Layout>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/approuver" element={<Approuver />} />
          <Route path="/detail/:code" element={<Details />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        </Layout>
    </div>
    </div>
  );
}
export default App;

