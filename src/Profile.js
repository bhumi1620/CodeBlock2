import React, { useState } from "react";
import "./Profile.css";

function Profile() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="profile-page">
      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <span className="close-btn" onClick={() => setSidebarOpen(false)}>
          &times;
        </span>
        <div className="sidebar-header">
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            className="sidebar-img"
          />
          <h3>Tima Bouzid</h3>
        </div>
        <a href="#">👤 Profile</a>
        <a href="#">🔔 Notifications</a>
        <a href="#">📊 Statistics</a>
        <a href="#">⚙️ Settings</a>
        <a href="#">❓ Help & Support</a>
        <a href="#">🚪 Log Out</a>
      </div>

      {/* Header */}
      <div className="header">
        <span className="menu-btn" onClick={() => setSidebarOpen(true)}>
          &#9776;
        </span>
        <h2>Dashboard</h2>
      </div>

      {/* Profile Section */}
      <div className="profile-info">
        <img src="https://i.pravatar.cc/100" alt="profile" />
        <h3>Tima Bouzid</h3>
        <p>Web Designer | Morocco</p>
        <div className="stats">
          <div className="stat-box">
            <span>20.7K</span> Likes
          </div>
          <div className="stat-box">
            <span>3.6K</span> Followers
          </div>
          <div className="stat-box">
            <span>1.2K</span> Following
          </div>
        </div>
        <button className="edit-btn">Edit Profile Info</button>
      </div>

      {/* Portfolio Section */}
      <div className="portfolio">
        <img src="https://via.placeholder.com/200x150/9b59b6/fff" alt="work" />
        <img src="https://via.placeholder.com/200x150/8e44ad/fff" alt="work" />
        <img src="https://via.placeholder.com/200x150/f39c12/fff" alt="work" />
        <img src="https://via.placeholder.com/200x150/2c3e50/fff" alt="work" />
      </div>
    </div>
  );
}

export default Profile;
