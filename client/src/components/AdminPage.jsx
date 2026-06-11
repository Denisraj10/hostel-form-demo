import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/applications');
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Admin Dashboard - All Applications</h2>
        <button onClick={fetchApplications}>Refresh</button>
      </div>

      {loading ? <p>Loading applications...</p> : (
        <div>
          {applications.length === 0 ? (
            <p>No applications yet.</p>
          ) : (
            applications.map((app, index) => (
              <div key={index} style={{ border: '1px solid #ddd', padding: '15px', margin: '15px 0', borderRadius: '8px' }}>
                <img
                  src={`http://localhost:5000/uploads/${app.photo}`}
                  alt="Student"
                  style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '8px' }}
                />
                <h3>{app.fullName}</h3>
                <p><strong>Email:</strong> {app.email}</p>
                <p><strong>Phone:</strong> {app.phone}</p>
                <p><strong>Course:</strong> {app.course} - {app.year}</p>
                <p><strong>Father:</strong> {app.fatherName}</p>
                <p><strong>DOB:</strong> {app.dob}</p>
                <p><strong>Address:</strong> {app.address}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AdminPage;