import React from "react";

function RoleStart({ onSelect }) {
  return (
    <div style={{ maxWidth: "400px", margin: "100px auto", textAlign: "center" }}>
      <h2>Sign up / Log in</h2>

      <button
        onClick={() => onSelect("Customer")}
        style={{
          display: "block",
          width: "100%",
          padding: "15px",
          margin: "10px 0",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Continue as Customer
      </button>

      <button
        onClick={() => onSelect("Artist")}
        style={{
          display: "block",
          width: "100%",
          padding: "15px",
          margin: "10px 0",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Continue as Artist
      </button>
    </div>
  );
}

export default RoleStart;
