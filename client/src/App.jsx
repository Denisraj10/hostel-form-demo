import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import StudentForm from './components/StudentForm';
import AdminPage from './components/AdminPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Home / Login Page */}
          <Route path="/" element={<Login />} />

          {/* Student Application Form */}
          <Route path="/student-form" element={<StudentForm />} />

          {/* Admin Dashboard */}
          <Route path="/admin" element={<AdminPage />} />

          {/* Redirect unknown routes to login */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;