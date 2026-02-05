import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:2026/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (res.ok) {

        alert("Account Created Successfully!");
        navigate("/login");

        setFormData({
          name: "",
          email: "",
          phone: "",
          password: "",
          confirmPassword: "",
        });

      } else {
        alert(data.message || "Signup failed");
      }

    } catch (error) {
      console.error("Error:", error);
      alert("Server Error. Please try again.");
    }
  };

  return (
    <div style={styles.mainContainer}>
      <div style={styles.signupBox}>

        {/* Brand */}
        <div style={styles.brandSection}>
          <h2 style={styles.brandTitle}>Success Online Course</h2>
          <p style={styles.brandSub}>Create your learning account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>

          {/* Name */}
          <div style={styles.field}>
            <label style={styles.label}>
              Full Name <span style={styles.star}>*</span>
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              style={styles.input}
            />
          </div>

          {/* Email */}
          <div style={styles.field}>
            <label style={styles.label}>
              Email Address <span style={styles.star}>*</span>
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              style={styles.input}
            />
          </div>

          {/* Phone */}
          <div style={styles.field}>
            <label style={styles.label}>
              Phone Number <span style={styles.star}>*</span>
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              pattern="[0-9]{10}"
              required
              style={styles.input}
            />
          </div>

          {/* Password */}
          <div style={styles.field}>
            <label style={styles.label}>
              Password <span style={styles.star}>*</span>
            </label>

            <div style={styles.passwordBox}>

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create password"
                required
                style={styles.passwordInput}
              />

              <span
                style={styles.eye}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>

            </div>
          </div>

          {/* Confirm Password */}
          <div style={styles.field}>
            <label style={styles.label}>
              Confirm Password <span style={styles.star}>*</span>
            </label>

            <div style={styles.passwordBox}>

              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                required
                style={styles.passwordInput}
              />

              <span
                style={styles.eye}
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? "🙈" : "👁️"}
              </span>

            </div>
          </div>

          <button type="submit" style={styles.button}>
            Create Account
          </button>

        </form>

        {/* Footer */}
        <div style={styles.footer}>
          Already have an account?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </div>

      </div>
    </div>
  );
};

/* Styles */

const styles = {
  mainContainer: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#CAE9FF",
    padding: "20px",
  },

  signupBox: {
    width: "100%",
    maxWidth: "420px",
    backgroundColor: "#ffffff",
    padding: "32px 28px",
    borderRadius: "18px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
  },

  brandSection: {
    textAlign: "center",
    marginBottom: "25px",
  },

  brandTitle: {
    color: "#1B4965",
    fontSize: "26px",
    fontWeight: "700",
  },

  brandSub: {
    color: "#1B4965",
    fontSize: "14px",
    opacity: "0.75",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
  },

  label: {
    marginBottom: "6px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#1B4965",
  },

  star: {
    color: "red",
  },

  input: {
    height: "44px",
    padding: "0 14px",
    borderRadius: "8px",
    border: "1px solid #62B6CB",
    fontSize: "14px",
    backgroundColor: "#F8FCFF",
    outline: "none",
    boxSizing: "border-box",
  },

  /* ✅ FIXED PASSWORD ALIGNMENT */

  passwordBox: {
    position: "relative",
    width: "100%",
    display: "flex",
    alignItems: "center",
  },

  passwordInput: {
    width: "100%",
    height: "44px",
    padding: "0 42px 0 14px",
    borderRadius: "8px",
    border: "1px solid #62B6CB",
    fontSize: "14px",
    backgroundColor: "#F8FCFF",
    outline: "none",
    boxSizing: "border-box",
  },

  eye: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    fontSize: "18px",
    userSelect: "none",
  },

  /* ---------------------------- */

  button: {
    marginTop: "12px",
    height: "46px",
    backgroundColor: "#5FA8D3",
    border: "none",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  },

  footer: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "13px",
    color: "#1B4965",
  },

  link: {
    color: "#5FA8D3",
    fontWeight: "500",
    cursor: "pointer",
  },
};

export default Signup;