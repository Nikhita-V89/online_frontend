import React, { useEffect, useState } from "react";

export default function Account() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [newName, setNewName] = useState("");

  useEffect(() => {
    const courseUser = localStorage.getItem("courseuser"); // phone number

    fetch("http://localhost:2026/users")
      .then((res) => res.json())
      .then((data) => {
        const usersArray = data.users;

        const matchedUser = usersArray.find(
          (u) => u.phone === courseUser
        );

        setUser(matchedUser);
        setNewName(matchedUser.name);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleUpdate = () => {
    fetch(`http://localhost:2026/users/${user.phone}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: newName,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Name updated successfully");
        setUser({ ...user, name: newName });
        setEditMode(false);
      })
      .catch((err) => console.error(err));
  };

  if (!user) return <h3>Loading user data...</h3>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Account</h2>

      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>

      {editMode ? (
        <>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <br /><br />
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setEditMode(false)}>Cancel</button>
        </>
      ) : (
        <>
          <p><b>Name:</b> {user.name}</p>
          <button onClick={() => setEditMode(true)}>Edit Name</button>
        </>
      )}
    </div>
  );
}
