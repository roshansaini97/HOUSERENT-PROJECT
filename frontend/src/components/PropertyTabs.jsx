// src/components/PropertyTabs.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const PropertyTabs = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{ display: "flex", padding: "1rem 2rem", gap: "1rem" }}>
      <button
        onClick={() => navigate("/properties")}
        style={{
          backgroundColor: location.pathname === "/properties" ? "green" : "#f0f0f0",
          color: location.pathname === "/properties" ? "white" : "black",
          border: "none",
          padding: "0.5rem 1rem",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Properties
      </button>

      <button
        onClick={() => navigate("/renthistory")}
        style={{
          backgroundColor: location.pathname === "/renthistory" ? "green" : "#f0f0f0",
          color: location.pathname === "/renthistory" ? "white" : "black",
          border: "none",
          padding: "0.5rem 1rem",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Rent History
      </button>
    </div>
  );
};

export default PropertyTabs;
