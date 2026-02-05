import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  const styles = {
    footer: {
      backgroundColor: "#1B4965",
      color: "#BEE9E8",
      padding: "40px 20px 0",
      fontFamily: "Arial, sans-serif",
    },
    top: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "30px",
      maxWidth: "1200px",
      margin: "auto",
    },
    box: {
      fontSize: "14px",
    },
    heading: {
      marginBottom: "15px",
      color: "#62B6CB",
      fontSize: "18px",
    },
    text: {
      color: "#BEE9E8",
      lineHeight: "1.6",
    },
    list: {
      listStyle: "none",
      padding: 0,
      margin: 0,
    },
    listItem: {
      marginBottom: "8px",
      color: "#BEE9E8",
    },
    link: {
      color: "#BEE9E8",
      textDecoration: "none",
      transition: "all 0.3s ease",
      display: "inline-block",
    },
    social: {
      display: "flex",
      gap: "12px",
      marginTop: "15px",
    },
    icon: {
      color: "#1B4965",
      backgroundColor: "#BEE9E8",
      padding: "10px",
      borderRadius: "50%",
      fontSize: "16px",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    bottom: {
      textAlign: "center",
      marginTop: "40px",
      padding: "15px 0",
      borderTop: "1px solid #62B6CB",
      fontSize: "14px",
      color: "#e8f0f0",
    },
  };

  const hoverColor = "#5FA8D3";

  return (
    <footer style={styles.footer}>
      <div style={styles.top}>
        {/* About */}
        <div style={styles.box}>
          <h3 style={styles.heading}>About Success Online Course</h3>
          <p style={styles.text}>
            Success Online Course is a modern e-learning platform offering
            high-quality courses in programming, technology, business, and
            design.
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.box}>
          <h3 style={styles.heading}>Quick Links</h3>
          <ul style={styles.list}>
            {[
              { name: "About Us", path: "/about" },
              { name: "Terms & Conditions", path: "/terms" },
              { name: "Privacy Policy", path: "/privacy" },
            ].map((item, index) => (
              <li key={index} style={styles.listItem}>
                <Link
                  to={item.path}
                  style={styles.link}
                  onMouseEnter={(e) => {
                    e.target.style.color = hoverColor;
                    e.target.style.textDecoration = "underline";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = styles.link.color;
                    e.target.style.textDecoration = "none";
                  }}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Courses */}
        <div style={styles.box}>
          <h3 style={styles.heading}>Popular Courses</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>Full Stack Development</li>
            <li style={styles.listItem}>React & Node.js</li>
            <li style={styles.listItem}>Java Programming</li>
            <li style={styles.listItem}>Data Science</li>
            <li style={styles.listItem}>UI / UX Design</li>
          </ul>
        </div>

        {/* Company */}
        <div style={styles.box}>
          <h3 style={styles.heading}>Company Details</h3>

          <p style={styles.text}>
            <strong>Phone:</strong>{" "}
            <Link
              to="/phone"
              style={styles.link}
              onMouseEnter={(e) => (e.target.style.color = hoverColor)}
              onMouseLeave={(e) => (e.target.style.color = styles.link.color)}
            >
              +91 98765 43210
            </Link>
          </p>

          <p style={styles.text}>
            <strong>Email:</strong>{" "}
            <Link
              to="/email"
              style={styles.link}
              onMouseEnter={(e) => (e.target.style.color = hoverColor)}
              onMouseLeave={(e) => (e.target.style.color = styles.link.color)}
            >
              support@successonlinecourse.com
            </Link>
          </p>

          <p style={styles.text}>
            <strong>Address:</strong>{" "}
            <Link
              to="/address"
              style={styles.link}
              onMouseEnter={(e) => (e.target.style.color = hoverColor)}
              onMouseLeave={(e) => (e.target.style.color = styles.link.color)}
            >
              Bengaluru, India
            </Link>
          </p>

          <div style={styles.social}>
            {[FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaTwitter].map(
              (Icon, i) => (
                <Icon
                  key={i}
                  style={styles.icon}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = hoverColor;
                    e.target.style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = styles.icon.backgroundColor;
                    e.target.style.transform = "scale(1)";
                  }}
                />
              )
            )}
          </div>
        </div>
      </div>

      <div style={styles.bottom}>
        © {new Date().getFullYear()} Success Online Course. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;