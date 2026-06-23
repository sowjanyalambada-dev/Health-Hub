import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  // ✅ Your JWT token
  const [token] = useState("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."); 

  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ weight: "", bloodPressure: "", notes: "" });

  // Load records when page opens
  useEffect(() => {
    axios.get("http://localhost:5000/api/records", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setRecords(res.data));
  }, [token]);

  // Add new record
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/records", form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const res = await axios.get("http://localhost:5000/api/records", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setRecords(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Health Hub</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Weight"
          value={form.weight}
          onChange={e => setForm({ ...form, weight: e.target.value })}
        />
        <input
          placeholder="Blood Pressure"
          value={form.bloodPressure}
          onChange={e => setForm({ ...form, bloodPressure: e.target.value })}
        />
        <input
          placeholder="Notes"
          value={form.notes}
          onChange={e => setForm({ ...form, notes: e.target.value })}
        />
        <button type="submit">Add Record</button>
      </form>

      <h2>My Records</h2>
      <ul>
        {records.map(r => (
          <li key={r._id}>{r.weight} | {r.bloodPressure} | {r.notes}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
