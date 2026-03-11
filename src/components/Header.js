import React from "react";

function Header({ count }) {
  return (
    <div style={{
      backgroundColor: "black",
      color: "white",
      padding: "15px",
      textAlign: "center"
    }}>
      <h2>Notifications: {count}</h2>
    </div>
  );
}

export default Header;