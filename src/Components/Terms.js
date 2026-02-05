import React, { useEffect } from "react";

const Terms = () => {

  // ✅ Auto scroll to top when page loads
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <>
      {/* Animation Styles */}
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
        `}
      </style>

      <div style={styles.page}>
        <div style={styles.box}>
          <h1 style={styles.title}>Terms & Conditions</h1>

          <p style={styles.text}>
            By accessing or using the services of Succes Online Course, you agree
            to abide by these Terms and Conditions. If you do not agree to these
            terms, you may not use our services.
          </p>

          <h2 style={styles.subtitle}>Acceptance of Terms</h2>
          <p style={styles.text}>
            By accessing or using our website, you agree to comply with and be bound
            by these Terms and Conditions. Continued use of the website signifies
            your acceptance of any updates made to these terms.
          </p>

          <h2 style={styles.subtitle}>Eligibility</h2>
          <p style={styles.text}>
            Users must be at least 18 years old or have parental/guardian consent to
            register and participate in exams. Accurate and truthful information
            must be provided during registration.
          </p>

          <h2 style={styles.subtitle}>User Account Responsibilities</h2>
          <p style={styles.text}>
            Users are responsible for maintaining the confidentiality of their
            account credentials. Any unauthorized access or use of your account
            must be reported to us immediately.
          </p>

          <h2 style={styles.subtitle}>Exam Conduct Guidelines</h2>
          <p style={styles.text}>
            Users must strictly follow all instructions provided during the
            examination. Cheating, plagiarism, or any form of malpractice is
            prohibited and will result in immediate disqualification.
          </p>

          <h2 style={styles.subtitle}>Technical Issues During Examination</h2>
          <p style={styles.text}>
            In the event of technical issues such as system failures, connectivity
            problems, or platform malfunctions, the affected examination results
            will be deemed invalid and will not be considered for evaluation. In
            such cases, candidates will receive a full refund of their examination
            fees. The refund will be processed within 7–10 business days through the
            original payment method.
          </p>

          <h2 style={styles.subtitle}>Fees and Payments</h2>
          <p style={styles.text}>
            Course fees must be paid in full before registration is considered
            complete. Fees are non-refundable unless explicitly stated otherwise.
          </p>

          <h2 style={styles.subtitle}>Website Usage Restrictions</h2>
          <p style={styles.text}>
            Users may not use the website for any illegal or unauthorized purposes.
            Any attempt to harm, disrupt, or exploit the website’s security or
            functionality is strictly prohibited.
          </p>

          <h2 style={styles.subtitle}>Intellectual Property</h2>
          <p style={styles.text}>
            All content on this website, including text, images, logos, and
            software, is the intellectual property of ARN Private Exam Conduct.
            Unauthorized reproduction or distribution is prohibited.
          </p>

          <h2 style={styles.subtitle}>Termination of Services</h2>
          <p style={styles.text}>
            We reserve the right to suspend or terminate user accounts for
            violations of these Terms and Conditions.
          </p>

          <h2 style={styles.subtitle}>Amendments</h2>
          <p style={styles.text}>
            We may update these Terms and Conditions from time to time. Continued
            use of the website indicates acceptance of the revised terms.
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

  box: {
    maxWidth: "900px",
    width: "100%",
    background: "#ffffff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    textAlign: "center",
    color: "#1B4965",
    animation: "fadeScaleUp 0.9s ease-out",
  },

  title: {
    fontSize: "36px",
    marginBottom: "20px",
    fontWeight: "bold",
    color: "#1B4965",
  },

  subtitle: {
    marginTop: "25px",
    fontSize: "22px",
    fontWeight: "bold",
    color: "#1B4965",
  },

  text: {
    fontSize: "16px",
    lineHeight: "1.7",
    color: "#1B4965",
  },
};

export default Terms;
