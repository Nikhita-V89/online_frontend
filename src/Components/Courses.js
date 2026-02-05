import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:2026";

const AddCourse = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [courses, setCourses] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    categoryId: "",
    courseName: "",
    description: "",
    fees: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);

  // Ref for scrolling to form
  const formTopRef = useRef(null);

  /* ================= FETCH ON LOAD ================= */
  useEffect(() => {
    fetchCategories();
    fetchCourses();
  }, []);

  /* ================= FETCH CATEGORIES ================= */
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_URL}/categories`);
      const data = await res.json();

      const formatted =
        data && typeof data === "object"
          ? Object.keys(data).map((key) => ({ id: key, ...data[key] }))
          : [];

      setCategories(formatted);
    } catch {
      setCategories([]);
    }
  };

  /* ================= FETCH COURSES ================= */
  const fetchCourses = async () => {
    try {
      const res = await fetch(`${API_URL}/courses`);
      const data = await res.json();
      setCourses(data);
    } catch (err) {
      console.error("Fetch courses failed", err);
      setCourses([]);
    }
  };

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image" && files && files[0]) {
      const file = files[0];

      setFormData({
        ...formData,
        image: file,
      });

      setImagePreview(URL.createObjectURL(file));
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // DUPLICATE CHECK
    const normalizedName = formData.courseName.trim().toLowerCase();

    const isDuplicate = courses.some((c) => {
      if (editId && c.id === editId) return false;

      return (
        c.categoryId === formData.categoryId &&
        c.courseName.trim().toLowerCase() === normalizedName
      );
    });

    if (isDuplicate) {
      alert("⚠️ This course is already added in this category!");
      return;
    }

    try {
      const form = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (value) form.append(key, value);
      });

      let url = `${API_URL}/courses`;
      let method = "POST";

      if (editId) {
        url = `${API_URL}/courses/${editId}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        body: form,
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed");
        return;
      }

      alert("✅ Saved Successfully");

      fetchCourses();
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  /* ================= RESET FORM ================= */
  const resetForm = () => {
    setFormData({
      categoryId: "",
      courseName: "",
      description: "",
      fees: "",
      image: null,
    });

    setImagePreview(null);
    setEditId(null);
  };

  /* ================= EDIT ================= */
  const handleEdit = (course) => {
    setFormData({
      categoryId: course.categoryId,
      courseName: course.courseName,
      description: course.description,
      fees: course.fees,
      image: null,
    });

    setImagePreview(course.image || null);
    setEditId(course.id);

    // Scroll to top (form)
    if (formTopRef.current) {
      formTopRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      const res = await fetch(`${API_URL}/courses/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        alert("Delete failed");
        return;
      }

      alert("🗑 Deleted");
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= UI ================= */
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <button style={styles.back} onClick={() => navigate("/admindashboard")}>
          ⬅ Back to Dashboard
        </button>

        {/* FORM */}
        <div style={styles.card} ref={formTopRef}>
          <h2>{editId ? "Edit Course" : "Add New Course"}</h2>

          <form onSubmit={handleSubmit} style={styles.form}>
            <label>
              Category <span style={styles.mandatory}>*</span>
            </label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">-- Select Category --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <label>
              Course Name <span style={styles.mandatory}>*</span>
            </label>
            <input
              type="text"
              name="courseName"
              value={formData.courseName}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <label>
              Description <span style={styles.mandatory}>*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              style={{ ...styles.input, height: 80 }}
              required
            />

            <label>
              Fees <span style={styles.mandatory}>*</span>
            </label>
            <input
              type="number"
              name="fees"
              value={formData.fees}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <label>
              Course Image <span style={styles.mandatory}>*</span>
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              style={styles.input}
              required={!editId}
            />

            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                style={{
                  marginTop: 10,
                  width: "100%",
                  maxHeight: 200,
                  objectFit: "cover",
                  borderRadius: 8,
                  border: "1px solid #ccc",
                }}
              />
            )}

            <button type="submit" style={styles.submitBtn}>
              {editId ? "Update Course" : "Add Course"}
            </button>
          </form>
        </div>

        {/* COURSE LIST */}
        <div style={styles.card}>
          <h3>Course List</h3>

          {courses.length === 0 && <p>No courses found</p>}
          {courses.map((course) => {
            const courseId = course._id || course.id;

            return (
              <div key={courseId} style={styles.courseItem}>
                <div>
                  <strong>{course.courseName}</strong>
                  <div>
                    {categories.find((c) => c.id === course.categoryId)?.name || "Unknown"}
                  </div>
                  <div>₹ {course.fees}</div>
                </div>

                <div>
                  <button
                    style={styles.editBtn}
                    onClick={() => handleEdit(course)}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(courseId)}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
};

/* STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#CAE9FF",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: 40,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#1B4965",
  },
  container: {
    width: "700px",
    minHeight: "100vh",
    backgroundColor: "#62B6CB",
    borderRadius: 16,
    padding: 25,
    overflowY: "auto",
    boxShadow: "0 16px 30px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
 back: {
  marginBottom: 15,
  padding: "6px 10px",      // smaller padding
  borderRadius: 6,         // smaller curve
  border: "none",
  cursor: "pointer",
  backgroundColor: "#255c7c",
  color: "#fff",
  fontWeight: "bold",
  fontSize: 12,            // smaller text
  width: "fit-content",   // button only as wide as content
},

  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 14,
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    color: "#1B4965",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  input: {
    padding: 12,
    borderRadius: 8,
    border: "1px solid #ccc",
    fontSize: 14,
    outline: "none",
  },
  submitBtn: {
    marginTop: 12,
    padding: "14px",
    fontSize: 16,
    borderRadius: 10,
    backgroundColor: "#5FA8D3",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
  courseItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: 12,
    borderBottom: "1px solid #ddd",
    borderRadius: 8,
    backgroundColor: "#f0f8ff",
    marginBottom: 10,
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
    fontWeight: "bold",
  },
  deleteBtn: {
    padding: "6px 12px",
    borderRadius: 8,
    border: "none",
    backgroundColor: "#E74C3C",
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "bold",
  },
  mandatory: {
    color: "red",
    marginLeft: 2,
  },
};

export default AddCourse;