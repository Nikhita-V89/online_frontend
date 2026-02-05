import React from "react";

const Email = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Email Us</h1>

      
      <p style={styles.text}>
        📧{" "}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=support@successonlinecourse.com"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          support@successonlinecourse.com
        </a>
      </p>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    maxWidth: "800px",
    margin: "auto",
    background: "#BEE9E8",     // soft background
    borderRadius: "12px",
    color: "#1B4965",          // primary
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px",
    color: "#1B4965",
  },
  text: {
    fontSize: "18px",
    color: "#62B6CB",          // secondary accent
  },
  link: {
    color: "#5FA8D3",          // main accent
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default Email;