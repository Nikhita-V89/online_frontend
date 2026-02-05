import React, { useState } from "react";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaCommentDots,
  FaUpload,
  FaPaperPlane,
  FaTimes,
} from "react-icons/fa";

const Help = () => {
  const [form, setForm] = useState({
    username: "",
    phone: "",
    email: "",
    concern: "",
    screenshot: null,
  });

  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [imageMsg, setImageMsg] = useState("");

  // Handle Input
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    // Phone: only numbers, max 10
    if (name === "phone") {
      if (!/^\d{0,10}$/.test(value)) return;
    }

    // Image Upload
    if (name === "screenshot" && files[0]) {
      const file = files[0];

      // Validate image size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert("Image must be less than 2MB");
        return;
      }

      setForm({ ...form, screenshot: file });
      setPreview(URL.createObjectURL(file));

      setImageMsg("Image uploaded successfully");

      setTimeout(() => {
        setImageMsg("");
      }, 2500);

      return;
    }

    setForm({ ...form, [name]: value });
  };

  // Remove Image
  const removeImage = () => {
    setForm({ ...form, screenshot: null });
    setPreview(null);
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.phone.length !== 10) {
      alert("Phone number must be 10 digits");
      return;
    }

    setLoading(true);

    const data = new FormData();

    Object.entries(form).forEach(([key, val]) => {
      if (val) data.append(key, val);
    });

    try {
      const res = await fetch("http://localhost:2026/api/concerns", {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.error || "Submission failed");

      alert("Request submitted successfully!");

      // Reset
      setForm({
        username: "",
        phone: "",
        email: "",
        concern: "",
        screenshot: null,
      });

      setPreview(null);
      e.target.reset();
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="help-page">

      {/* Header */}
      <div className="header">
        <h1>Help & Support</h1>
        <p>We are here to assist you</p>
      </div>

      {/* Card */}
      <div className="help-card">

        <h3>Submit Your Request</h3>

        <p className="note">
          Fields marked with <span>*</span> are required
        </p>

        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="input-box">
            <FaUser className="icon" />
            <input
              name="username"
              placeholder="Username *"
              required
              value={form.username}
              onChange={handleChange}
            />
          </div>

          {/* Phone */}
          <div className="input-box">
            <FaPhone className="icon" />
            <input
              name="phone"
              placeholder="Phone Number *"
              required
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div className="input-box">
            <FaEnvelope className="icon" />
            <input
              name="email"
              type="email"
              placeholder="Email (Optional)"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          {/* Concern */}
          <div className="input-box textarea">
            <FaCommentDots className="icon" />
            <textarea
              name="concern"
              placeholder="Describe your problem *"
              required
              value={form.concern}
              onChange={handleChange}
            />
          </div>

          {/* Upload */}
          <div className="upload-section">
            <label className="file-upload">
              <FaUpload /> Choose Screenshot
              <input
                type="file"
                name="screenshot"
                accept="image/*"
                onChange={handleChange}
              />
            </label>

            <span className="upload-hint">Max size: 2MB</span>
          </div>

          {/* Upload Message */}
          {imageMsg && <p className="upload-msg">{imageMsg}</p>}

          {/* Image Preview */}
          {preview && (
            <div className="preview-box">
              <img src={preview} alt="Preview" />

              {/* Cancel Button On Image */}
              <button
                type="button"
                className="image-cancel-btn"
                onClick={removeImage}
              >
                <FaTimes />
              </button>
            </div>
          )}

          {/* Button */}
          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : (
              <>
                <FaPaperPlane /> Send Request
              </>
            )}
          </button>

        </form>
      </div>

      {/* CSS */}
      <style>{`

/* Page */
.help-page{
  min-height:100vh;
  background:#CAE9FF;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  padding:20px;
  font-family:Segoe UI, sans-serif;
  color:#1B4965;
}

/* Header */
.header{
  text-align:center;
  margin-bottom:20px;
}

/* Card */
.help-card{
  width:100%;
  max-width:420px;
  background:#62B6CB;
  padding:25px 22px;
  border-radius:18px;
  box-shadow:0 8px 25px rgba(0,0,0,0.15);
}

/* Inputs */
.input-box{
  display:flex;
  align-items:center;
  gap:10px;
  background:white;
  padding:10px 12px;
  border-radius:10px;
  margin-bottom:14px;
}

.icon{
  color:#1B4965;
}

.input-box input,
.input-box textarea{
  width:100%;
  border:none;
  outline:none;
}

/* Upload */
.file-upload{
  width:100%;
  background:#5FA8D3;
  color:white;
  padding:10px;
  text-align:center;
  border-radius:10px;
  cursor:pointer;
  display:flex;
  justify-content:center;
  gap:8px;
}

.file-upload input{
  display:none;
}

/* Preview */
.preview-box{
  position:relative;
  display:flex;
  justify-content:center;
  margin-bottom:15px;
}

.preview-box img{
  width:160px;
  height:160px;
  object-fit:cover;
  border-radius:12px;
  border:2px solid #1B4965;
}

/* Cancel Button ON IMAGE */
.image-cancel-btn{
  position:absolute;
  top:6px;
  right:6px;
  width:26px;
  height:26px;
  background:#dc2626;
  color:white;
  border:none;
  border-radius:50%;
  display:flex;
  align-items:center;
  justify-content:center;
  cursor:pointer;
  font-size:12px;
  box-shadow:0 2px 6px rgba(0,0,0,0.3);
  transition:0.2s;
}

.image-cancel-btn:hover{
  background:#b91c1c;
  transform:scale(1.1);
}

/* Button */
button{
  width:100%;
  padding:12px;
  border:none;
  border-radius:10px;
  background:#5FA8D3;
  color:white;
  font-weight:bold;
  cursor:pointer;
}

button:disabled{
  opacity:0.6;
}

      `}</style>

    </div>
  );
};

export default Help;