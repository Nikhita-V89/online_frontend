import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header
      style={{
        backgroundColor: "#1B4965",
        color: "#BEE9E8",
        padding: "16px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: "Poppins, Arial, sans-serif",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      }}
    >
      {/* Logo / Title */}
      <div
        style={{
          fontSize: "24px",
          fontWeight: "700",
          cursor: "pointer",
          color: "#62B6CB",
          letterSpacing: "0.5px",
        }}
        onClick={() => navigate("/user")}
      >
        Success Online Course
      </div>

      {/* Navigation */}
      <nav
        style={{
          display: "flex",
          gap: "24px",
          alignItems: "center",
          fontWeight: "500",
          fontSize: "15px",
        }}
      >
        <span style={{ cursor: "pointer" }} onClick={() => navigate("/user")}>
          Dashboard
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/user/admission-track")}
        >
          Admission Track
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => window.open("https://meet.google.com", "_blank")}
        >
          G-Meet
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/user/notifications")}
        >
          Notifications
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/user/help")}
        >
          Help
        </span>

        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#7244ef",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            fontFamily: "Poppins, Arial, sans-serif",
          }}
        >
          Logout
        </button>
      </nav>
    </header>
  );
};

export default Header;