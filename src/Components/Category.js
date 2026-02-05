import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:2026"; // your backend URL

const Category = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [parentCategory, setParentCategory] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [error, setError] = useState("");
  const [popupMsg, setPopupMsg] = useState(""); // popup message
  const [popupVisible, setPopupVisible] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_URL}/categories`);
      const data = await res.json();
      const formatted = data && Array.isArray(data)
        ? data
        : data
        ? Object.keys(data).map((key) => ({ id: key, ...data[key] }))
        : [];
      setCategories(formatted);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setCategories([]);
    }
  };

  const showPopup = (message) => {
    setPopupMsg(message);
    setPopupVisible(true);
    setTimeout(() => setPopupVisible(false), 3000); // hide after 3 sec
  };

  const saveCategory = async () => {
    if (!categoryName.trim()) return;

    const duplicate = categories.some(
      (c) =>
        c.name.toLowerCase() === categoryName.toLowerCase() &&
        c.id !== editingId
    );
    if (duplicate) {
      setError("⚠️ Category already exists");
      return;
    }
    setError("");

    const body = { name: categoryName, parent: parentCategory || null };

    try {
      if (editingId) {
        await fetch(`${API_URL}/categories/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        showPopup("✅ Category updated successfully!");
      } else {
        await fetch(`${API_URL}/categories`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        showPopup("✅ Category added successfully!");
      }
      setCategoryName("");
      setParentCategory("");
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      console.error(err);
      showPopup("⚠️ Something went wrong!");
    }
  };

  const deleteCategory = async (id) => {
    if (!window.confirm("Delete category?")) return;
    try {
      await fetch(`${API_URL}/categories/${id}`, { method: "DELETE" });
      setCategories((prev) => prev.filter((c) => c.id !== id));
      showPopup("🗑 Category deleted successfully!");
    } catch (err) {
      console.error(err);
      showPopup("⚠️ Delete failed!");
    }
  };

  const filtered = categories.filter(
    (c) => c.name && c.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div style={styles.page}>
      {/* POPUP MESSAGE */}
      {popupVisible && <div style={styles.popup}>{popupMsg}</div>}

      <button style={styles.backBtn} onClick={() => navigate("/admindashboard")}>
        ⬅ Back to Dashboard
      </button>

      {/* ADD / EDIT CATEGORY */}
      <div style={styles.card}>
        <h2 style={styles.title}>
          {editingId ? "Edit Category" : "Add Category"}
        </h2>

        <input
          style={styles.input}
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          placeholder="Enter category name"
        />

        {error && <p style={styles.error}>{error}</p>}

        <button style={styles.primaryBtn} onClick={saveCategory}>
          {editingId ? "Update Category" : "Add Category"}
        </button>
      </div>

      {/* CATEGORY LIST */}
      <div style={styles.card}>
        <h3 style={styles.title}>Category List</h3>

        <input
          style={styles.search}
          placeholder="Search categories..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        {filtered.length === 0 && <p style={styles.empty}>No categories found</p>}

        {filtered.map((cat, index) => (
          <div key={cat.id} style={styles.row}>
            <span>
              {index + 1}. <strong>{cat.name}</strong>{" "}
              {cat.parent && (
                <span style={styles.parentText}>
                  (Parent: {categories.find((p) => p.id === cat.parent)?.name})
                </span>
              )}
            </span>
            <div>
              <button
                style={styles.editBtn}
                onClick={() => {
                  setCategoryName(cat.name);
                  setParentCategory(cat.parent || "");
                  setEditingId(cat.id);
                  setError("");
                }}
              >
                ✏️
              </button>
              <button
                style={styles.deleteBtn}
                onClick={() => deleteCategory(cat.id)}
              >
                🗑
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ================= STYLES ================= */
const styles = {
  page: {
    minHeight: "100vh",
    padding: "50px 20px",
    backgroundColor: "#CAE9FF",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#1B4965",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
  },
  popup: {
    position: "fixed",
    top: 20,
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#5FA8D3",
    color: "#fff",
    padding: "12px 24px",
    borderRadius: 8,
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    zIndex: 1000,
    animation: "fadein 0.3s",
  },
  backBtn: {
    alignSelf: "flex-start",
    marginBottom: 30,
    padding: "10px 20px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    backgroundColor: "#5FA8D3",
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
    transition: "0.3s",
  },
  card: {
    width: "100%",
    maxWidth: 600,
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 16,
    marginBottom: 30,
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: 20,
    color: "#1B4965",
    fontSize: 20,
    fontWeight: "600",
  },
  input: {
    width: "100%",
    padding: 14,
    borderRadius: 10,
    border: "1px solid #ccc",
    marginBottom: 20,
    fontSize: 15,
    outline: "none",
    boxSizing: "border-box",
  },
  search: {
    width: "100%",
    padding: 12,
    borderRadius: 10,
    border: "1px solid #ccc",
    marginBottom: 20,
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
  },
  primaryBtn: {
    padding: "12px 20px",
    borderRadius: 10,
    border: "none",
    backgroundColor: "#5FA8D3",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: 15,
    transition: "0.3s",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottom: "1px solid #eee",
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#f9f9f9",
  },
  editBtn: {
    marginRight: 10,
    padding: "6px 12px",
    borderRadius: 8,
    border: "none",
    backgroundColor: "#5FA8D3",
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
    transition: "0.3s",
  },
  deleteBtn: {
    padding: "6px 12px",
    borderRadius: 8,
    border: "none",
    backgroundColor: "#E74C3C",
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
    transition: "0.3s",
  },
  error: {
    color: "#E74C3C",
    marginBottom: 15,
    fontSize: 14,
  },
  empty: {
    color: "#777",
    fontStyle: "italic",
    textAlign: "center",
    padding: 15,
  },
  parentText: {
    fontStyle: "italic",
    color: "#555",
  },
};

export default Category;