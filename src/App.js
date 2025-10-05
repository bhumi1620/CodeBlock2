import './App.css';
import BlocklyWorkspace from './BlocklyWorkspace';
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";
import Profile from "./Profile";  // ✅ Import your profile page

function App() {
  return (
    <div className="App">
      <Router>
        {/* Navbar */}
        <nav className="navbar">
          <div className="logo">CodeBlocking 🧩</div>
          <ul className="nav-links">
            <li><Link to="/workspace">Files</Link></li>
            <li><a href="#">Save</a></li>
            <li><a href="#">Tutorials</a></li>
            <li><Link to="/profile">Profile</Link></li>
            <li><Link to="/">Login</Link></li>
            <li><Link to="/signup">Signup</Link></li>
          </ul>
        </nav>

        {/* Routes */}
        <Routes>
          {/* Default route */}
          <Route path="/login" element={<Login />} />

          {/* Signup route */}
          <Route path="/signup" element={<Signup />} />

          {/* Blockly workspace */}
          <Route path="/workspace" element={<BlocklyWorkspace />} />

          {/* Profile page */}
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
