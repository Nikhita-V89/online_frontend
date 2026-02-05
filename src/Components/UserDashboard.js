import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";

const API_URL = "http://localhost:2026";
const DEFAULT_IMAGE = "https://via.placeholder.com/300x200?text=No+Image";

export default function UserDashboard() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCategories();
    fetchCourses();
  }, []);

  /* ================= FETCH CATEGORIES ================= */
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_URL}/categories`);
      const data = await res.json();

      const formatted = Array.isArray(data)
        ? data
        : Object.keys(data || {}).map((key) => ({ id: key, ...data[key] }));

      setCategories(formatted);
    } catch (err) {
      console.error("Failed to fetch categories", err);
      setCategories([]);
    }
  };

  /* ================= FETCH COURSES ================= */
  const fetchCourses = async () => {
    try {
      const res = await fetch(`${API_URL}/courses`);
      const data = await res.json();
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch courses", err);
      setCourses([]);
    }
  };

  /* ================= FILTER ================= */
  const filteredCourses = courses.filter((c) => {
    const matchCategory = selectedCategory
      ? String(c.categoryId) === String(selectedCategory)
      : true;

    const matchSearch = c.courseName
      ?.toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  /* ================= IMAGE URL FIX ================= */
  const getImageUrl = (image) => {
    if (!image) return DEFAULT_IMAGE;

    if (typeof image === "string" && image.startsWith("http")) return image;

    if (typeof image === "string" && image.length > 100) {
      return `data:image/png;base64,${image}`;
    }

    if (image.startsWith("uploads")) return `${API_URL}/${image}`;

    return `${API_URL}/uploads/${image}`;
  };

  return (
    <div style={styles.container}>
      <Header />

      <div style={styles.content}>
        <h2>Browse Courses</h2>

        {/* ===== FILTER BAR ===== */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={styles.select}
          >
            <option value="">-- All Categories --</option>

            {categories.map((cat) => (
              <option key={cat.id || cat._id} value={cat.id || cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Search course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.search}
          />
        </div>

        {/* ===== COURSE LIST ===== */}
        <div style={styles.courseGrid}>
          {filteredCourses.length === 0 && <p>No courses found</p>}

          {filteredCourses.map((course) => {
            const courseId = course._id || course.id;

            return (
              <div key={courseId} style={styles.card}>
                <img
                  src={getImageUrl(course.image)}
                  alt={course.courseName}
                  style={styles.image}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = DEFAULT_IMAGE;
                  }}
                />

                <h3>{course.courseName}</h3>

                <p>{course.description}</p>

                <p style={{ fontWeight: "bold" }}>
                  ₹ {course.fees}
                </p>

                {/* ===== ENROLL BUTTON (LINKED) ===== */}
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <button
                    style={styles.btnPrimary}
                    onClick={() =>
                      navigate("/enroll", { state: { course } })
                    }
                  >
                    Enroll
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  container: {
    minHeight: "100vh",
    background: "#e5ecec",
    display: "flex",
    flexDirection: "column",
  },
  content: {
    flex: 1,
    padding: "40px",
    color: "#1B4965",
  },
  select: {
    padding: "10px",
    borderRadius: "8px",
    fontSize: "16px",
  },
  search: {
    padding: "10px",
    borderRadius: "8px",
    fontSize: "16px",
    border: "1px solid #ccc",
    flex: 1,
  },
  courseGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    padding: "16px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "140px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  btnPrimary: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    background: "#5FA8D3",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
