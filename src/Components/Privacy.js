import React, { useEffect } from "react";

const Privacy = () => {

  // ✅ Scroll to top when page opens
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <>
      {/* Animation styles */}
      <style>
        {`
          @keyframes fadeScaleUp {
            from {
              opacity: 0;
              transform: translateY(30px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

      <div style={styles.page}>
        <div style={styles.container}>
          <h1 style={{ ...styles.title, animation: "fadeUp 0.6s ease-out" }}>
            Privacy Policy
          </h1>

          <p style={{ ...styles.text, animation: "fadeUp 0.8s ease-out" }}>
            Success Online Course respects your privacy and is committed to
            protecting your personal information. This Privacy Policy explains
            how we collect, use, and safeguard your data when you use our services.
          </p>

          <h2 style={{ ...styles.subtitle, animation: "fadeUp 0.9s ease-out" }}>
            Information We Collect
          </h2>
          <p style={styles.text}>
            <strong>Personal Information:</strong> Name, email address, phone number,
            payment details, and other information required for registration.
          </p>
          <p style={styles.text}>
            <strong>Exam Data:</strong> Exam performance, submitted answers, and scores.
          </p>
          <p style={styles.text}>
            <strong>Technical Information:</strong> IP address, browser type, device
            information, and cookies used for website functionality and analytics.
          </p>

          <h2 style={styles.subtitle}>How We Use Your Information</h2>
          <p style={styles.text}>• To register and authenticate users.</p>
          <p style={styles.text}>• To conduct, manage, and evaluate online exams.</p>
          <p style={styles.text}>• To communicate updates, exam results, and notifications.</p>

          <h2 style={styles.subtitle}>Data Sharing</h2>
          <p style={styles.text}>
            We do not share your personal information with third parties except
            when required by law or with your explicit consent.
          </p>

          <h2 style={styles.subtitle}>Data Security</h2>
          <p style={styles.text}>
            We employ industry-standard security measures to protect your data.
            While we strive to safeguard your information, no system is completely secure.
          </p>

          <h2 style={styles.subtitle}>User Rights</h2>
          <p style={styles.text}>
            <strong>Access:</strong> Users may request access to their personal data.
          </p>
          <p style={styles.text}>
            <strong>Rectification:</strong> Users can update or correct inaccurate data.
          </p>
          <p style={styles.text}>
            <strong>Deletion:</strong> Users may request deletion of their data,
            subject to legal and operational requirements.
          </p>

          <h2 style={styles.subtitle}>Third-Party Services</h2>
          <p style={styles.text}>
            We may use third-party payment gateways or analytics tools to improve
            our services. These third parties have their own privacy policies.
          </p>

          <h2 style={styles.subtitle}>Retention of Data</h2>
          <p style={styles.text}>
            User data is retained only for as long as necessary to fulfill
            operational, legal, and regulatory requirements.
          </p>

          <h2 style={styles.subtitle}>Changes to the Privacy Policy</h2>
          <p style={styles.text}>
            We may update this Privacy Policy periodically. Users will be notified
            of significant changes through the website or email communication.
          </p>
        </div>
      </div>
    </>
  );
};

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    background: "#CAE9FF",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px",
    boxSizing: "border-box",
  },

  container: {
    maxWidth: "900px",
    width: "100%",
    background: "#ffffff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    color: "#1B4965",
    animation: "fadeScaleUp 0.8s ease-out",
  },

  title: {
    fontSize: "36px",
    marginBottom: "20px",
    fontWeight: "bold",
    textAlign: "center",
    color: "#1B4965",
  },

  subtitle: {
    marginTop: "25px",
    marginBottom: "8px",
    fontSize: "22px",
    fontWeight: "bold",
    color: "#1B4965",
  },

  text: {
    fontSize: "16px",
    lineHeight: "1.7",
    marginBottom: "10px",
    color: "#1B4965",
  },
};

export default Privacy;
