// src/pages/Dashboard.jsx
import React, { useState } from "react";
import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "User";

  const [activeTab, setActiveTab] = useState("properties");
  const [filter, setFilter] = useState("");

  // Dummy data for properties
  const properties = [
    { id: 1, location: "Delhi", name: "Luxury Flat", price: "₹15000/month" },
    { id: 2, location: "Mumbai", name: "Sea View Apartment", price: "₹25000/month" },
    { id: 3, location: "Delhi", name: "Budget Room", price: "₹8000/month" }
  ];

  // Dummy data for rent history
  const rentHistory = [
    { sr: 1, bookingId: "B001", propertyId: "P101", location: "Delhi", name: "Rahul", contact: "9********0" },
    { sr: 2, bookingId: "B002", propertyId: "P102", location: "Mumbai", name: "Amit", contact: "9********0" }
  ];

  const filteredProperties = properties.filter((p) =>
    filter ? p.location.toLowerCase().includes(filter.toLowerCase()) : true
  );

  const logout = () => {
    localStorage.removeItem("username");
    navigate("/signin", { replace: true });
  };

  return (
    <div className="dashboard">
      {/* Navbar */}
      <div className="navbar">
        <div className="logo">HOUSERENT</div>
        <div className="nav-right">
          <span className="username">{username}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="main">
        {/* Sidebar */}
        <div className="sidebar">
          <button
            className={activeTab === "properties" ? "active" : ""}
            onClick={() => setActiveTab("properties")}
          >
            Properties
          </button>
          <button
            className={activeTab === "rentHistory" ? "active" : ""}
            onClick={() => setActiveTab("rentHistory")}
          >
            Rent History
          </button>
        </div>

        {/* Content Area */}
        <div className="content">
          {activeTab === "properties" && (
            <div>
              <h2>Properties</h2>
              <input
                type="text"
                placeholder="Filter by location..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="filter-input"
              />
              {filteredProperties.length > 0 ? (
                <ul className="property-list">
                  {filteredProperties.map((p) => (
                    <li key={p.id}>
                      <strong>{p.name}</strong> - {p.location} - {p.price}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No properties are available.</p>
              )}
            </div>
          )}

          {activeTab === "rentHistory" && (
            <div>
              <h2>Rent History</h2>
              <table>
                <thead>
                  <tr>
                    <th>Sr No.</th>
                    <th>Booking ID</th>
                    <th>Property ID</th>
                    <th>Location</th>
                    <th>Name</th>
                    <th>Contact No.</th>
                  </tr>
                </thead>
                <tbody>
                  {rentHistory.map((item) => (
                    <tr key={item.sr}>
                      <td>{item.sr}</td>
                      <td>{item.bookingId}</td>
                      <td>{item.propertyId}</td>
                      <td>{item.location}</td>
                      <td>{item.name}</td>
                      <td>{item.contact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
