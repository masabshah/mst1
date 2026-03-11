import React from "react";

function NotificationButton({ addNotification }) {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <button
        onClick={addNotification}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Add Notification
      </button>
    </div>
  );
}

export default NotificationButton;