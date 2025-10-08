import React, { useEffect, useState } from 'react';
import './Style/Status.css';

const Status = () => {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/candidates');
      const data = await res.json();
      console.log('Fetched candidates:', data);
      if (data.success) setCandidates(data.data);
    } catch (err) {
      console.error('Error fetching candidates:', err);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/candidates/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setCandidates((prev) =>
          prev.map((c) => (c._id === id ? { ...c, status: newStatus } : c))
        );
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  // Function to assign class based on status
  const getStatusClass = (status) => {
    if (status === 'Pending') return 'status-pending';
    if (status === 'Reviewed') return 'status-reviewed';
    if (status === 'Hired') return 'status-hired';
    return '';
  };

  return (
    <div className="status-container">
      <div className="status-table">
        <h2 className="status-title">Candidate Status</h2>
        <table
          className="dashboard-table"
          border={1}
          cellPadding={10}
          cellSpacing={0}
          style={{ margin: 'auto', marginTop: '20px' }}
        >
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Job Title</th>
              <th>Status</th>
              <th>Resume</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((c, idx) => (
              <tr key={c._id}>
                <td>{idx + 1}</td>
                <td>{c.name}</td>
                <td>{c.jobTitle}</td>
                <td>
                  <select
                    className={`status-select ${getStatusClass(c.status)}`}
                    value={c.status}
                    onChange={(e) => handleStatusChange(c._id, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Hired">Hired</option>
                  </select>
                </td>
                <td>
                  {c.resumeFile ? (
                    <a
                      href={`http://localhost:5000/uploads/${c.resumeFile}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Download
                    </a>
                  ) : (
                    'No File'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Status;
