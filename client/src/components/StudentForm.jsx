import React, { useState } from 'react';
import axios from 'axios';

const StudentForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    gender: '',
    email: '',
    phone: '',
    address: '',
    course: '',
    year: '',
    fatherName: '',
    motherName: '',
    guardianContact: '',
    previousInstitution: '',
    nationality: 'Indian',
    bloodGroup: '',
  });

  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (photo) data.append('photo', photo);

    try {
      await axios.post('http://localhost:5000/submit-application', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setMessage('✅ Application Submitted Successfully!');
      // Reset form
      setFormData({
        fullName: '', dob: '', gender: '', email: '', phone: '', address: '',
        course: '', year: '', fatherName: '', motherName: '', guardianContact: '',
        previousInstitution: '', nationality: 'Indian', bloodGroup: ''
      });
      setPhoto(null);
      setPreview(null);
    } catch (err) {
      setMessage('❌ Failed to submit application. Please try again.');
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gray-800 p-4 mb-2">Hostel Admission Form</h1>
          <p className="text-gray-600">Please fill all the required information carefully</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-10">
          
          {/* Personal Information Section */}
          <div className="mb-10">
            <h2 className="text-2xl font-semibold bg-gray-700 p-4 mb-6 border-b pb-3">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name <span className="text-red-500">*</span></label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth <span className="text-red-500">*</span></label>
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender <span className="text-red-500">*</span></label>
                <select name="gender" value={formData.gender} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl">
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number <span className="text-red-500">*</span></label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                <input type="text" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl" placeholder="O+, A-, etc." />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Permanent Address <span className="text-red-500">*</span></label>
              <textarea name="address" value={formData.address} onChange={handleChange} required rows="3"
                className="w-full px-4 py-3 border border-gray-800 rounded-xl resize-y"></textarea>
            </div>
          </div>

          {/* Academic Information */}
          <div className="mb-10">
            <h2 className="text-2xl font-semibold bg-gray-800 p-4 mb-6 border-b pb-3">Academic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course / Program <span className="text-red-500">*</span></label>
                <input type="text" name="course" value={formData.course} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Year / Semester <span className="text-red-500">*</span></label>
                <input type="text" name="year" value={formData.year} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl" placeholder="1st Year" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Previous Institution <span className="text-red-500">*</span></label>
                <input type="text" name="previousInstitution" value={formData.previousInstitution} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl" />
              </div>
            </div>
          </div>

          {/* Family Information */}
          <div className="mb-10">
            <h2 className="text-2xl font-semibold bg-gray-800 p-4 mb-6 border-b pb-3">Family / Guardian Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Father's Name <span className="text-red-500">*</span></label>
                <input type="text" name="fatherName" value={formData.fatherName} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mother's Name <span className="text-red-500">*</span></label>
                <input type="text" name="motherName" value={formData.motherName} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Guardian Contact Number <span className="text-red-500">*</span></label>
                <input type="tel" name="guardianContact" value={formData.guardianContact} onChange={handleChange} required
                  className="w-full px-4 py-3 border border-gray-800 rounded-xl" />
              </div>
            </div>
          </div>

          {/* Photo Upload */}
          <div className="mb-10">
            <h2 className="text-2xl font-semibold bg-gray-800 p-4 mb-6">Student Photograph</h2>
            <div className="border-2 border-dashed border-gray-800 rounded-2xl p-8 text-center hover:border-blue-400 transition">
              <input type="file" accept="image/*" onChange={handlePhotoChange} required className="hidden" id="photo" />
              <label htmlFor="photo" className="cursor-pointer">
                {preview ? (
                  <img src={preview} alt="Preview" className="mx-auto w-40 h-40 object-cover rounded-2xl shadow-md" />
                ) : (
                  <div className="text-gray-500">
                    <p className="text-lg">Click to upload passport size photo</p>
                    <p className="text-sm mt-1">JPG, PNG • Max 5MB</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 text-lg font-semibold rounded-2xl transition-all duration-200 
              ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg'}`}
          >
            {loading ? 'Submitting Application...' : 'Submit Application'}
          </button>

          {message && (
            <p className={`mt-6 text-center text-lg font-medium ${message.includes('Success') ? 'text-green-600' : 'text-red-600'}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default StudentForm;