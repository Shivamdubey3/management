import React, { useState, useEffect } from 'react';
import './Style/Dashboard.css';

const Dashboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch candidates from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/candidates'); // backend route
        if (!response.ok) throw new Error('Network response was not ok');

        const data = await response.json();
        console.log('Fetched candidates:', data);
        if (data.success) {
          setCandidates(data.data);
        } else {
          throw new Error('Failed to fetch candidates');
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Delete candidate
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this candidate?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/candidates/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        setCandidates((prev) => prev.filter((c) => c._id !== id));
      } else {
        alert('Failed to delete candidate');
      }
    } catch (err) {
      console.error(err);
      alert('Error deleting candidate');
    }
  };

  // Filter by job title
  const filteredCandidates = candidates.filter((candidate) =>
    candidate.jobTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <p style={{ textAlign: 'center' }}>Loading...</p>;
  if (error) return <p style={{ textAlign: 'center', color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <div className='search-bar'>
        <label className='visually-hidden'>Search by job title :</label>
        <input
          id='search-input'
          className='search-input'
          placeholder='Search by job title'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <h1 className='heading-title'>Dashboard Candidates</h1>

      <table className='dashboard-table' border={1} cellPadding={10} cellSpacing={0} style={{ margin: '0 auto' }}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Job Title</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCandidates.length > 0 ? (
            filteredCandidates.map((candidate, idx) => (
              <tr key={candidate._id}>
                <td>{idx + 1}</td>
                <td>{candidate.name}</td>
                <td>{candidate.jobTitle}</td>
                <td>{candidate.status}</td>
                <td>
                  <button
                    className='delete-btn'
                    onClick={() => handleDelete(candidate._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan='5' style={{ textAlign: 'center' }}>
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
