import React from "react";
import logo from "../images/logo.png";

const NavBar = () => {
  return (
    <nav style={{
      background: "#F6F4F1",
      borderRadius: "20px",
      margin: "32px auto 0 auto",
      maxWidth: 1200,
      padding: "16px 32px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
    }}>
      <div style={{ flex: 1, display: "flex", justifyContent: "flex-start" }}>
        <img
          src={logo}
          alt="Logo"
          style={{
            height: 40,
            width: "auto",
            marginLeft: 50,
          }}
        />
      </div>
      <div style={{ display: "flex", gap: 16, marginLeft: 32 }}>
        <button
          style={{
            background: "#fff",
            border: "1px solid #D9D9D9",
            color: "#23211F",
            borderRadius: 20,
            padding: "8px 28px",
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Log in
        </button>
        <button
          style={{
            background: "#23211F",
            color: "#fff",
            border: "none",
            borderRadius: 20,
            padding: "8px 28px",
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Sign up
        </button>
      </div>
    </nav>
  );
};

export default NavBar;