import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:2026";

const Notification = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [newNotification, setNewNotification] = useState("");

  const fetchNotifications = async () => {
    try {
      const res = await fetch(`${API_URL}/notifications`);
      const data = await res.json();

      // LIFO: newest first
      const sorted = data.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setNotifications(sorted);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newNotification.trim()) return;

    const notificationData = {
      title: newNotification,
      createdAt: new Date().toISOString(),
    };

    const res = await fetch(`${API_URL}/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(notificationData),
    });

    const savedNotification = await res.json();

    // Add new notification at top (LIFO)
    setNotifications((prev) => [savedNotification, ...prev]);

    setNewNotification("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this notification?")) return;

    await fetch(`${API_URL}/notifications/${id}`, {
      method: "DELETE",
    });

    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div style={styles.container}>
      <button style={styles.backBtn} onClick={() => navigate("/admindashboard")}>
        ⬅ Back
      </button>

      <div style={styles.card}>
        <h2 style={styles.heading}>Add Notification</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* 🔽 changed input to textarea */}
          <textarea
            style={styles.input}
            value={newNotification}
            onChange={(e) => setNewNotification(e.target.value)}
            placeholder="Enter notification"
          />
          <button style={styles.sendBtn}>Send</button>
        </form>
      </div>

      <div style={styles.card}>
        <h2 style={styles.heading}>Notifications</h2>
        <ul style={styles.list}>
          {notifications.map((n) => (
            <li key={n.id} style={styles.listItem}>
              <div style={styles.textBox}>
                <b style={styles.notificationText}>{n.title}</b>
                <br />
                <small style={styles.date}>
                  {new Date(n.createdAt).toLocaleString()}
                </small>
              </div>

              <button
                style={styles.deleteBtn}
                onClick={() => handleDelete(n.id)}
              >
                🗑 Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    background: "#CAE9FF",
    minHeight: "100vh",
    fontFamily: "Segoe UI, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  backBtn: {
    alignSelf: "flex-start",
    marginBottom: "20px",
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    background: "#5FA8D3",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  },

  card: {
    background: "#ffffff",
    padding: "30px",
    marginBottom: "25px",
    borderRadius: "16px",
    boxShadow: "0 6px 14px rgba(0,0,0,0.15)",
    width: "100%",
    maxWidth: "800px",
  },

  heading: {
    marginBottom: "20px",
    color: "#1B4965",
    fontSize: "26px",
    textAlign: "center",
  },

  form: {
    display: "flex",
    gap: "14px",
  },

  // 🔽 updated input style for multiline
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: "16px",
    minHeight: "80px",
    resize: "vertical",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },

  sendBtn: {
  padding: "6px 14px",   // smaller than before
  borderRadius: "8px",
  border: "none",
  background: "#5FA8D3",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "18px",      // smaller text
  height: "fit-content",
  alignSelf: "center",
},


  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },

  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "14px",
    marginBottom: "12px",
    border: "1px solid #b7babb",
    borderRadius: "8px",
    gap: "10px",
  },

  textBox: {
    flex: 1,
  },

  notificationText: {
    wordBreak: "break-word",
    whiteSpace: "pre-wrap",
    fontSize: "16px",
  },

  date: {
    color: "#6b7280",
    fontSize: "14px",
  },

  deleteBtn: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    background: "#ef4444",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default Notification;
