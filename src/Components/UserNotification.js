import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:2026";

const UserNotification = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/notifications`)
      .then((res) => res.json())
      .then((data) => {
        // ✅ LIFO: newest first
        const sorted = data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setNotifications(sorted);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}> Notifications</h2>

      {notifications.length === 0 ? (
        <p style={styles.empty}>No notifications yet</p>
      ) : (
        notifications.map((n) => (
          <div key={n.id} style={styles.card}>
            <div style={styles.icon}></div>

            <div style={styles.content}>
              <div style={styles.title}>{n.title}</div>
              <div style={styles.date}>
                {n.createdAt
                  ? new Date(n.createdAt).toLocaleString()
                  : "Just now"}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default UserNotification;

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px",
    background: "#CAE9FF",
    fontFamily: "Segoe UI, sans-serif",
    color: "#1B4965",
  },

  heading: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "30px",
    color: "#1B4965",
    fontWeight: "bold",
  },

  empty: {
    textAlign: "center",
    fontSize: "18px",
    color: "#1B4965",
  },

  card: {
  display: "flex",
  alignItems: "center",
  background: "#ffffff",
  padding: "10px 14px",
  borderRadius: "12px",
  marginBottom: "10px",
  boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
  transition: "0.3s",

  maxWidth: "600px",   // 👈 makes box shorter in length
  marginLeft: "auto",
  marginRight: "auto",
},

  icon: {
    fontSize: "26px",
    marginRight: "15px",
  },

  content: {
    flex: 1,
  },

 title: {
  fontSize: "18px",
  fontWeight: "600",
  color: "#1B4965",
  whiteSpace: "normal",
  wordBreak: "break-word",
  overflowWrap: "break-word",
},


  date: {
    marginTop: "5px",
    fontSize: "13px",
    color: "#1B4965",
    opacity: 0.7,
  },
};
