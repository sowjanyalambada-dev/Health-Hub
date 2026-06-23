// src/components/ViewRecords.js
import React, { useEffect, useState } from 'react';
import API from '../api'; // ✅ your axios instance
import './ViewRecords.css';
import BackButton from './BackButton'; // ✅ import reusable Back button

function ViewRecords() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const token = localStorage.getItem('token'); // ✅ ensure protected route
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

  return (
    <div className="view-records-container">
      <BackButton /> {/* ✅ Back button at the top */}
      <h2>All Patient Records</h2>
      {records.length === 0 ? (
        <p>No records found.</p>
      ) : (
        records.map((record) => (
          <div key={record._id} className="record-card">
            <h3>{record.patientName}</h3>
            <p><strong>Age:</strong> {record.age}</p>
            <p><strong>Condition:</strong> {record.condition}</p>
            <p><strong>Blood Pressure:</strong> {record.bloodPressure || 'N/A'}</p>
            <p><strong>Weight:</strong> {record.weight || 'N/A'} kg</p>
            <p><strong>Notes:</strong> {record.notes || 'N/A'}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default ViewRecords;
