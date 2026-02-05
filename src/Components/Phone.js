import React from "react";

const Phone = () => {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Call Us</h1>

        <p style={styles.text}>
          Need immediate help? Call us directly.
        </p>

        {/* Entire phone line clickable for one-click dialer */}
        <p
          style={styles.phone}
          onClick={() => (window.location.href = "tel:+919876543210")}
        >
          📞 +91 98765 43210
        </p>

        <p style={styles.text}>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:support@successonlinecourse.com"
            style={styles.link}
          >
            support@successonlinecourse.com
          </a>
        </p>

        <p style={styles.text}>
          <strong>Address:</strong> Bengaluru, Karnataka, India
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    background: "#CAE9FF", // full-page background
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    boxSizing: "border-box",
  },
  container: {
    maxWidth: "800px",
    width: "100%",
    background: "#BEE9E8",
    borderRadius: "16px",
    padding: "40px",
    textAlign: "center",
    color: "#1B4965",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#1B4965",
  },
  text: {
    fontSize: "18px",
    marginBottom: "12px",
    color: "#1B4965",
  },
  phone: {
    fontSize: "22px",
    fontWeight: "600",
    marginTop: "20px",
    color: "#2563eb",
    cursor: "pointer",
    transition: "color 0.3s ease",
  },
  link: {
    color: "#1B4965",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default Phone;
