import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // No popup for empty fields
    if (!phone || !password) {
      return;
    }

    try {
      const res = await fetch("http://localhost:2026/users");
      const data = await res.json();

      if (!res.ok) {
        return;
      }

      const users = data.users;

      const user = users.find(
        (u) => u.phone === phone && u.password === password
      );

      if (user) {
        // Save login
        localStorage.setItem("courseuser", user.phone);

        // Redirect to dashboard
        navigate("/");

      } else {
        // No popup
        console.log("Invalid phone or password");
      }

    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h2 style={styles.title}>Success Online Course</h2>

        <form onSubmit={handleSubmit} style={styles.form}>

          {/* Phone */}
          <div style={styles.inputBox}>
            <label style={styles.label}>Phone Number</label>

            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          {/* Password */}
          <div style={styles.inputBox}>
            <label style={styles.label}>Password</label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          {/* Button */}
          <button type="submit" style={styles.button}>
            Login
          </button>

        </form>

        {/* Links */}
        <div style={styles.links}>

          <p>
            Forgot Password?{" "}
            <span style={styles.link}>
              Click Here
            </span>
          </p>

          <p>
            New User?{" "}
            <span
              style={styles.link}
              onClick={() => navigate("/signup")}
            >
              Register
            </span>
          </p>

        </div>

      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#CAE9FF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, Arial, sans-serif",
    padding: "20px",
  },

  container: {
    width: "100%",
    maxWidth: "380px",
    backgroundColor: "#ffffff",
    padding: "35px 30px",
    borderRadius: "18px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
    textAlign: "center",
  },

  title: {
    color: "#1B4965",
    marginBottom: "25px",
    fontSize: "24px",
    fontWeight: "700",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  inputBox: {
    display: "flex",
    flexDirection: "column",
    textAlign: "left",
  },

  label: {
    marginBottom: "6px",
    color: "#1B4965",
    fontSize: "14px",
    fontWeight: "600",
  },

  input: {
    height: "44px",
    padding: "0 14px",
    borderRadius: "8px",
    border: "1px solid #62B6CB",
    fontSize: "14px",
    backgroundColor: "#F8FCFF",
    outline: "none",
  },

  button: {
    height: "46px",
    backgroundColor: "#5FA8D3",
    color: "#ffffff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "8px",
  },

  links: {
    marginTop: "18px",
    fontSize: "14px",
    color: "#1B4965",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  link: {
    color: "#5FA8D3",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default Login;