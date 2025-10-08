import React, { useState } from 'react';
import './Style/Form.css';

const Form = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    jobTitle: '',
    resume: null,
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [uploadedFile, setUploadedFile] = useState('');

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');

    // Validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      alert('Invalid email address');
      return;
    }
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert('Invalid 10-digit phone number');
      return;
    }
    if (!formData.resume || formData.resume.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }

    try {
      setLoading(true);
      const data = new FormData();
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('phone', formData.phone);
      data.append('jobTitle', formData.jobTitle);
      data.append('resumeFile', formData.resume);

      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: data,
      });

      if (!response.ok) throw new Error('Failed to submit');
      const result = await response.json();

      setSuccessMessage(result.message);
      setUploadedFile(result.data.resumeFile);
      setFormData({ name: '', email: '', phone: '', jobTitle: '', resume: null }); // reset form
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong! Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Referral Form</h2>
      <form onSubmit={handleSubmit} className="referral-form">
        <div className="form-group">
          <label>Candidate Name:</label>
          <input
            name="name"
            placeholder="Candidate Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            name="email"
            type="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number:</label>
          <input
            name="phone"
            type="tel"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Job Title:</label>
          <input
            name="jobTitle"
            type="text"
            placeholder="Enter Job Title"
            value={formData.jobTitle}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Resume (PDF only):</label>
          <input
            name="resume"
            type="file"
            accept="application/pdf"
            onChange={handleChange}
            required
          />
        </div>

        <button className='form-button' type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>

      {successMessage && (
        <div className="success-message">
          ✅ {successMessage}
          {uploadedFile && (
            <p>
              📄 Uploaded File: <strong>{uploadedFile}</strong>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Form;
