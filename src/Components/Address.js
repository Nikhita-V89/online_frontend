import React from "react";

const Address = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Our Address</h1>

      <p style={styles.text}>
        🏢 Success Online Course
      </p>

      <p style={styles.text}>
        Bengaluru, Karnataka, India
      </p>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    maxWidth: "800px",
    margin: "auto",
    background: "#BEE9E8",   // soft background
    color: "#1B4965",        // primary text
    borderRadius: "12px",
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px",
    color: "#1B4965",        // primary
  },
  text: {
    fontSize: "18px",
    color: "#5FA8D3",        // main accent
  },
};

export default Address;