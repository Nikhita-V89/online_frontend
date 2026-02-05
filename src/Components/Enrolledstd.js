import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const EnrollmentPage = () => {
  const location = useLocation();
  const courseFromDashboard = location.state?.course;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    paymentMethod: "credit-card",
    agreeTerms: false,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const courseData = courseFromDashboard || {
    courseName: "Web Development Bootcamp",
    instructor: "John Doe",
    fees: 299,
    duration: "12 weeks",
    lessons: 48,
    category: "Programming",
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Phone validation: only digits & max 10 length
    if (name === "phone") {
      if (!/^\d*$/.test(value)) return; // block alphabets/symbols
      if (value.length > 10) return;    // block more than 10 digits
    }

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.phone.length !== 10) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    setLoading(true);
    await new Promise((res) => setTimeout(res, 1500));

    console.log("Enrollment:", formData, courseData);

    setLoading(false);
    setSuccess(true);

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      paymentMethod: "credit-card",
      agreeTerms: false,
    });
  };

  if (success) {
    return (
      <div className="success-box">
        <h1>✅ Enrollment Successful</h1>
        <p>You enrolled in {courseData.courseName}</p>
        <button onClick={() => setSuccess(false)}>Enroll Again</button>
        <Style />
      </div>
    );
  }

  return (
    <div className="main-container">
      <div className="card">
        {/* LEFT */}
        <div className="left">
          <h1>Enroll Now</h1>
          <h2>{courseData.courseName}</h2>
          <p><b>Price:</b> ₹ {courseData.fees}</p>
          <p><b>Category:</b> {courseData.category}</p>
        </div>

        {/* RIGHT */}
        <div className="right">
          <h2>Student Info</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone (10 digits only)"
              value={formData.phone}
              onChange={handleChange}
              inputMode="numeric"
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />

            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
            >
              <option value="credit-card">Credit Card</option>
              <option value="paypal">PayPal</option>
              <option value="bank">Bank</option>
              <option value="crypto">Crypto</option>
            </select>

            <div className="check">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                required
              />
              <label>I agree to Terms</label>
            </div>

            <button type="submit" disabled={!formData.agreeTerms || loading}>
              {loading ? "Processing..." : "Enroll"}
            </button>
          </form>
        </div>
      </div>

      <Style />
    </div>
  );
};

/* ================= INLINE CSS ================= */

const Style = () => (
  <style>{`
*{
  box-sizing:border-box;
  font-family:Arial;
  color:#1B4965;
}

.main-container{
  min-height:100vh;
  background:#CAE9FF;
  display:flex;
  justify-content:center;
  align-items:center;
}

.card{
  max-width:900px;
  width:100%;
  background:#62B6CB;
  display:grid;
  grid-template-columns:1fr 1fr;
  border-radius:15px;
  overflow:hidden;
  box-shadow:0 10px 25px rgba(0,0,0,0.1);
}

.left{
  background:#62B6CB;
  padding:30px;
}

.right{
  padding:30px;
  background:white;
}

input,select{
  width:100%;
  padding:12px;
  margin-bottom:15px;
  border-radius:8px;
  border:2px solid #62B6CB;
  outline:none;
}

.check{
  display:flex;
  gap:10px;
  align-items:center;
}

button{
  width:100%;
  padding:12px;
  background:#5FA8D3;
  color:white;
  border:none;
  border-radius:8px;
  font-size:16px;
  cursor:pointer;
}

.success-box{
  min-height:100vh;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  background:#CAE9FF;
}

@media(max-width:800px){
  .card{
    grid-template-columns:1fr;
  }
}
`}</style>
);

export default EnrollmentPage;
