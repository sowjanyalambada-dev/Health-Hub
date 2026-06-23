import React, { useEffect, useState } from 'react';
import API from '../api';
import './Dashboard.css';
import Navbar from '../components/Navbar';
import BackButton from './BackButton'; // ✅ import reusable Back button
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [records, setRecords] = useState([]);
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [condition, setCondition] = useState('');
  const [bloodPressure, setBloodPressure] = useState('');
  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/');
    }
  }, [navigate]);

  // Fetch records
  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await API.get('/records', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRecords(res.data);
      } catch (err) {
        alert('Error fetching records: ' + (err.response?.data?.message || err.message));
      }
    };
    fetchRecords();
  }, []);

  // Add or Update record
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const recordData = { patientName, age, condition, bloodPressure, weight, notes };

      if (editId) {
        const res = await API.put(`/records/${editId}`, recordData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRecords(records.map(r => r._id === editId ? res.data : r));
        setEditId(null);
        alert('Record updated successfully!');
      } else {
        const res = await API.post('/records', recordData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRecords([...records, res.data]);
        alert('Record added successfully!');
      }

      // Reset form
      setPatientName('');
      setAge('');
      setCondition('');
      setBloodPressure('');
      setWeight('');
      setNotes('');
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  };

  // Delete record
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try {
      const token = localStorage.getItem('token');
      await API.delete(`/records/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecords(records.filter(r => r._id !== id));
      alert('Record deleted successfully!');
    } catch (err) {
      alert('Error deleting record: ' + (err.response?.data?.message || err.message));
    }
  };

  // Edit record
  const handleEdit = (record) => {
    setPatientName(record.patientName);
    setAge(record.age);
    setCondition(record.condition);
    setBloodPressure(record.bloodPressure);
    setWeight(record.weight);
    setNotes(record.notes);
    setEditId(record._id);
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <BackButton /> {/* ✅ Back button at the top */}
      <h2>Health Records</h2>

      {/* Add / Edit Record Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          required
        /><br />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        /><br />
        <input
          type="text"
          placeholder="Condition"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          required
        /><br />
        <input
          type="text"
          placeholder="Blood Pressure"
          value={bloodPressure}
          onChange={(e) => setBloodPressure(e.target.value)}
        /><br />
        <input
          type="number"
          placeholder="Weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        /><br />
        <textarea
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        ></textarea><br />
        <button type="submit">{editId ? 'Update Record' : 'Add Record'}</button>
      </form>

      {/* View All Records Button */}
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button onClick={() => navigate('/records')}>View All Records</button>
      </div>

      {/* Records List */}
      <ul>
        {records.map((r) => (
          <li key={r._id}>
            <strong>{r.patientName}</strong> (Age: {r.age}) — {r.condition}
            <div>
              BP: {r.bloodPressure || 'N/A'} | Weight: {r.weight || 'N/A'} | Notes: {r.notes}
            </div>
            <button onClick={() => handleEdit(r)}>Edit</button>
            <button onClick={() => handleDelete(r._id)}>Delete</button>
          </li>
        ))}
      </ul>

      <footer style={{ textAlign: 'center', marginTop: '20px', color: '#777' }}>
        © 2026 Health Hub. All rights reserved.
      </footer>
    </div>
  );
}

export default Dashboard;
