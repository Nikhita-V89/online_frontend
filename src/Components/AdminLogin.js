import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [userid, setUserid] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:2026/api/admin");
      const data = await response.json();

      if (userid === data.userid && password === data.password) {
        setMessage("✅ Login successful!");

        setTimeout(() => {
          navigate("/admindashboard");
        }, 1000);
      } else {
        setMessage("❌ Invalid credentials");
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Server error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.iconCircle}>
            <svg
              style={styles.icon}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h2 style={styles.heading}>Admin Login</h2>
          <p style={styles.subtitle}>
            Enter your credentials to access the dashboard
          </p>
        </div>

        <div style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>User ID</label>
            <input
              type="text"
              placeholder="Enter your user ID"
              value={userid}
              onChange={(e) => setUserid(e.target.value)}
              onKeyPress={handleKeyPress}
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              style={styles.input}
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={isLoading}
            style={{
              ...styles.button,
              ...(isLoading ? styles.buttonDisabled : {}),
            }}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>

          {message && (
            <div
              style={{
                ...styles.message,
                ...(message.includes("✅")
                  ? styles.messageSuccess
                  : styles.messageError),
              }}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#CAE9FF",   // ✅ changed background color
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif",
    padding: "20px",
  },

  container: {
    width: "100%",
    maxWidth: "420px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 20px 60px rgba(27, 73, 101, 0.3)",
    overflow: "hidden",
  },
  header: {
    padding: "40px 40px 30px",
    textAlign: "center",
    background: "linear-gradient(135deg, #1B4965 0%, #5FA8D3 100%)",
    color: "#ffffff",
  },
  iconCircle: {
    width: "80px",
    height: "80px",
    margin: "0 auto 20px",
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: "40px",
    height: "40px",
    color: "#ffffff",
  },
  heading: {
    margin: "0 0 8px",
    fontSize: "28px",
    fontWeight: "700",
  },
  subtitle: {
    margin: "0",
    fontSize: "14px",
    opacity: "0.95",
  },
  form: {
    padding: "40px",
  },
  inputGroup: {
    marginBottom: "24px",
  },
  label: {
    marginBottom: "8px",
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "#1B4965",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    fontSize: "15px",
    border: "2px solid #62B6CB",
    borderRadius: "8px",
    outline: "none",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "14px",
    fontSize: "16px",
    fontWeight: "600",
    color: "#ffffff",
    background: "linear-gradient(135deg, #1B4965 0%, #62B6CB 100%)",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "8px",
    boxShadow: "0 4px 12px rgba(27, 73, 101, 0.4)",
  },
  buttonDisabled: {
    opacity: "0.6",
    cursor: "not-allowed",
  },
  message: {
    marginTop: "20px",
    padding: "12px 16px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    textAlign: "center",
  },
  messageSuccess: {
    backgroundColor: "#BEE9E8",
    color: "#1B4965",
    border: "1px solid #62B6CB",
  },
  messageError: {
    backgroundColor: "#fee2e2",
    color: "#991b1b",
    border: "1px solid #fca5a5",
  },
};

if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    input:focus {
      border-color: #1B4965 !important;
      box-shadow: 0 0 0 3px rgba(95, 168, 211, 0.3) !important;
    }
    button:not(:disabled):hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(27, 73, 101, 0.5) !important;
    }
    button:not(:disabled):active {
      transform: translateY(0);
    }
  `;
  document.head.appendChild(styleSheet);
}

export default AdminLogin;