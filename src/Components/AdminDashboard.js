import React from "react";
import { useNavigate } from "react-router-dom";

const logoUrl = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const categoryCard = { name: "Category", icon: "📂", page: "/category" };

  const enrolledCard = {
    name: "Enrolled Students",
    icon: "👨‍🎓",
    page: "/enrolled",
  };

  const otherCards = [
    { name: "Courses", icon: "📘", page: "/course" },
    { name: "Notification", icon: "🔔", page: "/Notification" },
    { name: "Concern", icon: "↔️", page: "/Concerns" },
  ];

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.logoSection}>
          <img src={logoUrl} alt="Logo" style={styles.logo} />
          <h1 style={styles.title}>SUCCESS ONLINE COURSE</h1>
        </div>
        <button style={styles.logout}>Logout</button>
      </div>

      <h2 style={styles.centerSubtitle}>Admin Dashboard</h2>

      {/* Grid */}
      <div style={styles.grid}>
        {/* Category Card */}
        <div
          style={styles.card}
          onClick={() => navigate(categoryCard.page)}
          onMouseOver={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
        >
          <div style={styles.icon}>{categoryCard.icon}</div>
          <h3>{categoryCard.name}</h3>
        </div>

        {/* Courses, Notification, Concern */}
        {otherCards.map((card, index) => (
          <div
            key={index}
            style={styles.card}
            onClick={() => navigate(card.page)}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <div style={styles.icon}>{card.icon}</div>
            <h3>{card.name}</h3>
          </div>
        ))}

        {/* Enrolled Students below Category */}
        <div
          style={{ ...styles.card, ...styles.enrolledCard }}
          onClick={() => navigate(enrolledCard.page)}
          onMouseOver={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
        >
          <div style={styles.icon}>{enrolledCard.icon}</div>
          <h3>{enrolledCard.name}</h3>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px",
    background: "#CAE9FF",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#1B4965",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
    padding: "15px 25px",
    background: "#1B4965",
    borderRadius: "12px",
  },

  logoSection: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  logo: {
    width: "60px",
    height: "60px",
    objectFit: "cover",
    borderRadius: "12px",
    border: "2px solid #4697ac",
  },

  title: {
    fontSize: "30px",
    fontWeight: "900",
    margin: 0,
    color: "#BEE9E8",
  },

  centerSubtitle: {
    textAlign: "center",
    marginTop: "15px",
    marginBottom: "40px",
    fontSize: "32px",
    fontWeight: "700",
    color: "#1B4965",
  },

  logout: {
    padding: "10px 22px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "#5FA8D3",
    color: "#1B4965",
    fontWeight: "bold",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
  },

  enrolledCard: {
    gridColumn: "1 / span 1", // ensures it starts below category
  },

  card: {
    background: "#62B6CB",
    padding: "30px",
    borderRadius: "16px",
    cursor: "pointer",
    textAlign: "center",
    color: "#1B4965",
    boxShadow: "0 6px 16px rgba(27, 73, 101, 0.2)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },

  icon: {
    fontSize: "40px",
    marginBottom: "10px",
    color: "#5FA8D3",
  },
};

export default AdminDashboard;
