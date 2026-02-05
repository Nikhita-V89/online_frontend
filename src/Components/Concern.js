import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";

const Concern = () => {
  const [concerns, setConcerns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [popup, setPopup] = useState({
    show: false,
    id: "",
    type: "",
    reason: "",
  });

  // ================= FETCH =================
  const fetchConcerns = async () => {
    try {
      const res = await fetch("http://localhost:2026/api/concerns");
      const data = await res.json();
      setConcerns(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConcerns();
  }, []);

  // ================= UPDATE =================
  const updateStatus = async (id, status, reason = "") => {
    try {
      await fetch(`http://localhost:2026/api/concerns/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status, reason }),
      });

      fetchConcerns();

      setPopup({
        show: false,
        id: "",
        type: "",
        reason: "",
      });
    } catch (err) {
      alert(err.message);
    }
  };

  const submitPopup = () => {
    if (popup.type === "reject" && !popup.reason.trim()) {
      return alert("Enter rejection reason");
    }

    updateStatus(
      popup.id,
      popup.type === "resolve" ? "resolved" : "rejected",
      popup.reason
    );
  };

  // ================= FILTER =================
  const filtered = concerns.filter(
    (c) =>
      c.username.toLowerCase().includes(search.toLowerCase()) ||
      c.concern.toLowerCase().includes(search.toLowerCase())
  );

  const pending = filtered.filter((c) => c.status === "pending");
  const resolved = filtered.filter((c) => c.status === "resolved");
  const rejected = filtered.filter((c) => c.status === "rejected");

  // ================= COUNT =================
  const total = concerns.length;
  const pendingCount = concerns.filter((c) => c.status === "pending").length;
  const resolvedCount = concerns.filter((c) => c.status === "resolved").length;
  const rejectedCount = concerns.filter((c) => c.status === "rejected").length;

  if (loading) {
    return <h3 style={{ textAlign: "center" }}>Loading...</h3>;
  }

  return (
    <div className="page">

      {/* ================= DASHBOARD ================= */}
      <div className="dashboard">

        <div className="box total">
          <h3>Total</h3>
          <p>{total}</p>
        </div>

        <div className="box pending">
          <h3>Pending</h3>
          <p>{pendingCount}</p>
        </div>

        <div className="box resolved">
          <h3>Resolved</h3>
          <p>{resolvedCount}</p>
        </div>

        <div className="box rejected">
          <h3>Rejected</h3>
          <p>{rejectedCount}</p>
        </div>

      </div>

      {/* ================= HEADER ================= */}
      <div className="top">
        <h2>Help Requests</h2>

        <div className="search">
          <FaSearch />
          <input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ================= PENDING ================= */}
      <h3 className="section-title">🟡 Pending Requests</h3>

      <div className="grid">
        {pending.map((c) => (
          <Card
            key={c.id}
            c={c}
            setPopup={setPopup}
            showButtons={true}
          />
        ))}
      </div>

      {pending.length === 0 && <p className="empty">No Pending Requests</p>}

      {/* ================= COMPLETED ================= */}
      <h3 className="section-title">✅ Completed Requests</h3>

      <div className="grid">
        {[...resolved, ...rejected].map((c) => (
          <Card key={c.id} c={c} showButtons={false} />
        ))}
      </div>

      {resolved.length + rejected.length === 0 && (
        <p className="empty">No Completed Requests</p>
      )}

      {/* ================= POPUP ================= */}
      {popup.show && (
        <div className="popup">
          <div className="popup-box">

            <h3>
              {popup.type === "resolve"
                ? "Confirm Resolution"
                : "Reject Request"}
            </h3>

            {popup.type === "reject" && (
              <textarea
                placeholder="Enter reason..."
                value={popup.reason}
                onChange={(e) =>
                  setPopup({ ...popup, reason: e.target.value })
                }
              />
            )}

            <div className="popup-btns">

              <button className="resolve" onClick={submitPopup}>
                Submit
              </button>

              <button
                className="reject"
                onClick={() =>
                  setPopup({
                    show: false,
                    id: "",
                    type: "",
                    reason: "",
                  })
                }
              >
                Cancel
              </button>

            </div>
          </div>
        </div>
      )}

      {/* ================= CSS ================= */}
      <style>{`

.page{
  background:#CAE9FF;
  min-height:100vh;
  padding:25px;
  font-family:Segoe UI, sans-serif;
  color:#1B4965;
}

/* Dashboard */

.dashboard{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
  gap:20px;
  margin-bottom:25px;
}

.box{
  background:#ffffffee;
  padding:18px;
  border-radius:14px;
  text-align:center;
  box-shadow:0 6px 15px rgba(0,0,0,0.15);
  border:2px solid #62B6CB;
}

.box h3{
  margin-bottom:6px;
  font-size:16px;
}

.box p{
  font-size:26px;
  font-weight:bold;
}

.total{border-top:5px solid #1B4965;}
.pending{border-top:5px solid #f59e0b;}
.resolved{border-top:5px solid #10b981;}
.rejected{border-top:5px solid #ef4444;}


/* Header */

.top{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:20px;
}

.top h2{
  color:#1B4965;
  font-weight:700;
}

.search{
  background:white;
  display:flex;
  gap:6px;
  padding:8px 14px;
  border-radius:25px;
  align-items:center;
  box-shadow:0 2px 6px rgba(0,0,0,0.1);
}

.search input{
  border:none;
  outline:none;
  color:#1B4965;
}


/* Section */

.section-title{
  margin:25px 0 15px;
  color:#1B4965;
  font-weight:700;
}


/* Grid */

.grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
  gap:22px;
}


/* Card */

.card{
  background:#ffffffee;
  padding:18px;
  border-radius:16px;
  box-shadow:0 6px 16px rgba(0,0,0,0.15);
  display:flex;
  flex-direction:column;
  border:2px solid #62B6CB;
}

.head{
  display:flex;
  justify-content:space-between;
}

.head h3{
  color:#1B4965;
}

.time{
  font-size:12px;
  color:#1B4965;
}

.msg{
  background:#CAE9FF;
  padding:10px;
  border-radius:8px;
  margin:10px 0;
  border:1px solid #62B6CB;
}

.msg-text{
  font-size:14px;
  word-wrap:break-word;
  white-space:pre-wrap;
  max-height:120px;
  overflow-y:auto;
  color:#1B4965;
}

.status{
  text-align:center;
  font-weight:bold;
  margin:8px 0;
}

.pending{color:#f59e0b;}
.resolved{color:#10b981;}
.rejected{color:#ef4444;}


/* Buttons */

.buttons{
  display:flex;
  gap:10px;
  margin-top:auto;
}

.buttons button{
  flex:1;
  padding:9px;
  border:none;
  border-radius:10px;
  color:white;
  font-weight:bold;
  cursor:pointer;
  box-shadow:0 2px 6px rgba(0,0,0,0.15);
}

.resolve{
  background:#5FA8D3;
}

.resolve:hover{
  background:#4a97c4;
}

.reject{
  background:#ef4444;
}

.reject:hover{
  background:#dc2626;
}


/* Popup */

.popup{
  position:fixed;
  inset:0;
  background:rgba(27,73,101,0.6);
  display:flex;
  justify-content:center;
  align-items:center;
}

.popup-box{
  background:white;
  padding:22px;
  border-radius:14px;
  width:350px;
  color:#1B4965;
  box-shadow:0 8px 20px rgba(0,0,0,0.2);
}

.popup-box textarea{
  width:100%;
  height:80px;
  margin:10px 0;
  border:1px solid #62B6CB;
  border-radius:6px;
  padding:6px;
}

.popup-btns{
  display:flex;
  gap:10px;
}

.popup-btns button{
  flex:1;
  padding:8px;
  border:none;
  border-radius:8px;
  color:white;
  font-weight:bold;
}


/* Empty */

.empty{
  text-align:center;
  margin:15px;
  color:#1B4965;
  font-weight:500;
}

      `}</style>
    </div>
  );
};

/* ================= CARD COMPONENT ================= */

const Card = ({ c, setPopup, showButtons }) => {
  return (
    <div className="card">

      <div className="head">
        <h3>{c.username}</h3>
        <span className="time">
          {new Date(c.createdAt).toLocaleString()}
        </span>
      </div>

      <p>📞 {c.phone}</p>
      <p>📧 {c.email || "Not Provided"}</p>

      <div className="msg">
        <strong>Concern:</strong>
        <p className="msg-text">{c.concern}</p>
      </div>

      <div className={`status ${c.status}`}>
        Status: {c.status}
      </div>

      {showButtons && (
        <div className="buttons">

          <button
            className="resolve"
            onClick={() =>
              setPopup({
                show: true,
                id: c.id,
                type: "resolve",
                reason: "",
              })
            }
          >
            Resolve
          </button>

          <button
            className="reject"
            onClick={() =>
              setPopup({
                show: true,
                id: c.id,
                type: "reject",
                reason: "",
              })
            }
          >
            Reject
          </button>

        </div>
      )}

    </div>
  );
};

export default Concern;