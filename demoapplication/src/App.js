import React from "react";
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from"./components/Login/Login";
import Registration from"./components/Registration/Registration";
import Home from "./components/Home/Home";
import Dashboard from "./components/Dashboard/Dashboard";
 
function App() {
  return (
      <Router>
      <div className="App">
        {/* Simple Navigation Menu */}
        <nav>
          <Link to="/login">Login</Link> |{" "}
          <Link to="/register">Register</Link>|{" "}
          <Link to="/home">Home</Link> |{" "}
          <Link to="/dashboard">Dashboard</Link>
        </nav>
        {/* Define Routes */}
        <Routes>
          <Route path="/" element={<Registration />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard/>} />
        </Routes>
      </div>
    </Router>
    
  );
}

export default App;
