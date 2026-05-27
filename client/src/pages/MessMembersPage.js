import React, { useState, useEffect } from 'react';
import api from '../services/api';
import '../styles/Mess.css';

const MessMembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterHostel, setFilterHostel] = useState('');

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await api.get('/mess/members');
      setMembers(response.data);
    } catch (err) {
      console.error('Failed to load members');
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.rollNumber.includes(searchTerm);
    const matchesHostel = !filterHostel || member.hostelName === filterHostel;
    return matchesSearch && matchesHostel;
  });

  const hostels = [...new Set(members.map(m => m.hostelName))];

  if (loading) return <div className="page-loader">Loading members...</div>;

  return (
    <div className="members-page">
      <div className="page-header">
        <h1>Mess Members</h1>
        <p>View all hostel residents in the mess</p>
      </div>

      <div className="filter-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name, email or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-box">
          <select 
            value={filterHostel}
            onChange={(e) => setFilterHostel(e.target.value)}
          >
            <option value="">All Hostels</option>
            {hostels.map(hostel => (
              <option key={hostel} value={hostel}>{hostel}</option>
            ))}
          </select>
        </div>
        <div className="member-count">
          Total: {filteredMembers.length} members
        </div>
      </div>

      {filteredMembers.length > 0 ? (
        <div className="members-grid">
          {filteredMembers.map(member => (
            <div key={member._id} className="member-card">
              <div className="member-avatar">
                {member.name.charAt(0).toUpperCase()}
              </div>
              <div className="member-info">
                <h3>{member.name}</h3>
                <p className="roll-number">{member.rollNumber}</p>
                <p className="hostel-info">
                  <span className="hostel-badge">{member.hostelName}</span>
                  <span className="room-badge">Room {member.roomNumber}</span>
                </p>
                <p className="branch">{member.branch}</p>
                <p className="semester">Semester {member.semester}</p>
              </div>
              <div className="member-status">
                <span className={`subscription-badge ${member.subscriptionStatus}`}>
                  {member.subscriptionStatus === 'active' ? '✓ Active' : member.subscriptionStatus}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-data">No members found matching your search</div>
      )}
    </div>
  );
};

export default MessMembersPage;
