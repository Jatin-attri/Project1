import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [users, setUsers] = useState([]); // 👈 to display saved users

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log("✅ User created:", data);

      // reset form
      setFormData({ name: "", email: "" });

      // update UI list
      setUsers([...users, data]);

      alert("User created successfully!");
    } catch (err) {
      console.error("❌ Error:", err);
      alert("Failed to create user");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create New User</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br /><br />
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br /><br />
        <button type="submit">Submit</button>
      </form>

      <h3>Users List</h3>
      <ul>
        {users.map((u, i) => (
          <li key={i}>{u.name} - {u.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
