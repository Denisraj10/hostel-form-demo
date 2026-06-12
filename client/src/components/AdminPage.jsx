import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all applications
  const fetchApplications = async () => {
    setLoading(true);

    try {
      const res = await axios.get("http://localhost:5000/applications");
      setApplications(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load applications.");
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Approve Application
  const approveApplication = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/applications/${id}/approve`
      );

      alert(res.data.message);

      setApplications((prev) =>
        prev.map((app) =>
          app._id === id ? { ...app, status: "Approved" } : app
        )
      );
    } catch (err) {
      console.error(err);
      alert("Failed to approve application.");
    }
  };

  // Delete Application
  const deleteApplication = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      const res = await axios.delete(
        `http://localhost:5000/applications/${id}`
      );

      alert(res.data.message);

      // Remove deleted application from state
      setApplications((prev) =>
        prev.filter((app) => app._id !== id)
      );
    } catch (err) {
      console.error(err);
      alert("Failed to delete application.");
    }
  };

  return (
    <div style={{ padding: "20px", background: "#f4f4f4", minHeight: "100vh" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>Admin Dashboard - Hostel Applications</h2>

        <button
          onClick={fetchApplications}
          
          style={{
            padding: "10px 20px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
         
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <h3 className=' text-black'>Loading applications...</h3>
      ) : applications.length === 0 ? (
        <h3 className=' text-black'>No Applications Found</h3>
      ) : (
        applications.map((app) => (
          <div
            key={app._id}
            style={{
              background: "#fff",
              borderRadius: "10px",
              padding: "20px",
              marginBottom: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={`http://localhost:5000/uploads/${app.photo}`}
              alt="Student"
              style={{
                width: "150px",
                height: "150px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "15px",
              }}
            />
             
            <h2 className=' bg-black text-white p-2 rounded-2xl'> {app.fullName} </h2>

            <p><strong>Email:</strong> {app.email}</p>
            <p><strong>Phone:</strong> {app.phone}</p>
            <p><strong>DOB:</strong> {app.dob}</p>
            <p><strong>Gender:</strong> {app.gender}</p>
            <p><strong>Course:</strong> {app.course}</p>
            <p><strong>Year:</strong> {app.year}</p>
            <p><strong>Father:</strong> {app.fatherName}</p>
            <p><strong>Mother:</strong> {app.motherName}</p>
            <p><strong>Guardian Contact:</strong> {app.guardianContact}</p>
            <p><strong>Nationality:</strong> {app.nationality}</p>
            <p><strong>Blood Group:</strong> {app.bloodGroup}</p>
            <p><strong>Previous Institution:</strong> {app.previousInstitution}</p>
            <p><strong>Address:</strong> {app.address}</p>  

            <p>

              <strong>Status:</strong>{" "}
              <span
                style={{
                  color:
                    app.status === "Approved" ? "green" : "orange",
                  fontWeight: "bold",
                }}
              >
                {app.status || "Pending"}
              </span>
            </p>

            <div
              style={{
                marginTop: "20px",
                display: "flex",
                gap: "15px",
              }}
            >
              <button
                onClick={() => approveApplication(app._id)}
                disabled={app.status === "Approved"}
                style={{
                  padding: "10px 20px",
                  background:
                    app.status === "Approved" ? "gray" : "green",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor:
                    app.status === "Approved"
                      ? "not-allowed"
                      : "pointer",
                }}
              >
                {app.status === "Approved"
                  ? "Approved ✓"
                  : "Approve"}
              </button>

              <button
                onClick={() => deleteApplication(app._id)}
                style={{
                  padding: "10px 20px",
                  background: "red",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminPage;