import React, { useEffect } from "react";
import { FaBullseye, FaEye, FaHeart, FaUsers } from "react-icons/fa";

const About = () => {

  // ✅ Scroll to top when page loads
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <>
      {/* Animations */}
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes scaleIn {
            from {
              opacity: 0;
              transform: scale(0.9);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}
      </style>

      <div style={styles.container}>
        <h1 style={{ ...styles.title, animation: "fadeUp 0.8s ease-out" }}>
          About Success Online Course
        </h1>

        <p style={{ ...styles.text, animation: "fadeUp 1s ease-out" }}>
          Success Online Course is a leading e-learning platform dedicated to
          empowering students and professionals with industry-ready skills.
          Our mission is to make high-quality education affordable, accessible,
          and practical for everyone.
        </p>

        {/* Mission, Vision, Values */}
        <div style={styles.cardGrid}>
          <div style={{ ...styles.card, animation: "scaleIn 0.6s ease-out" }}>
            <FaBullseye size={40} color="#1B4965" />
            <h3 style={styles.cardTitle}>Our Mission</h3>
            <p style={styles.cardText}>
              To provide innovative and skill-based online education that prepares
              students for real-world challenges through structured learning and mentorship.
            </p>
          </div>

          <div style={{ ...styles.card, animation: "scaleIn 0.8s ease-out" }}>
            <FaEye size={40} color="#1B4965" />
            <h3 style={styles.cardTitle}>Our Vision</h3>
            <p style={styles.cardText}>
              To become a global learning platform bridging the gap between education
              and industry with accessible and high-quality digital learning.
            </p>
          </div>

          <div style={{ ...styles.card, animation: "scaleIn 1s ease-out" }}>
            <FaHeart size={40} color="#1B4965" />
            <h3 style={styles.cardTitle}>Our Values</h3>
            <p style={styles.cardText}>
              Quality education, student-first approach, innovation, integrity,
              transparency, and inclusivity in learning.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <h2 style={{ ...styles.subtitle, animation: "fadeUp 1s ease-out" }}>
          Our Team
        </h2>

        <div style={{ ...styles.teamCard, animation: "fadeUp 1.2s ease-out" }}>
          <FaUsers size={35} color="#1B4965" />
          <p style={styles.text}>
            Our team consists of experienced instructors, subject matter experts,
            and dedicated mentors who are passionate about teaching and guiding
            students toward success.
          </p>
        </div>

        {/* Call To Action */}
        <p style={{ ...styles.callToAction, animation: "fadeUp 1.4s ease-out" }}>
          Start your learning journey today and take the first step toward a
          successful career with Success Online Course!
        </p>
      </div>
    </>
  );
};

const styles = {
  container: {
    padding: "40px",
    width: "100%",
    minHeight: "100vh",
    background: "#CAE9FF",
    color: "#1B4965",
    boxSizing: "border-box",

    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "stretch",
  },

  title: {
    fontSize: "44px",
    marginBottom: "20px",
    textAlign: "center",
    fontWeight: "bold",
    color: "#1B4965",
  },

  subtitle: {
    marginTop: "40px",
    marginBottom: "15px",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: "30px",
    color: "#1B4965",
  },

  text: {
    fontSize: "18px",
    lineHeight: "1.7",
    marginBottom: "15px",
    textAlign: "center",
    color: "#1B4965",
  },

  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "40px",
  },

  card: {
    background: "#62B6CB",
    padding: "25px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
  },

  cardTitle: {
    marginTop: "10px",
    marginBottom: "10px",
    fontWeight: "bold",
    fontSize: "24px",
    color: "#1B4965",
  },

  cardText: {
    fontSize: "16px",
    lineHeight: "1.6",
    color: "#1B4965",
  },

  teamCard: {
    background: "#62B6CB",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
    textAlign: "center",
    marginTop: "20px",
  },

  callToAction: {
    marginTop: "50px",
    fontSize: "22px",
    fontWeight: "bold",
    textAlign: "center",
    color: "#1B4965",
  },
};

export default About;
