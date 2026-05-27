import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import '../styles/ProfilePages.css';

const ConfirmationPage = () => {
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      const response = await api.get('/profile/get');
      setProfileData(response.data.user);
    } catch (err) {
      setServerError('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await api.put('/profile/complete');
      localStorage.removeItem('profileDraft');
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to complete profile');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="profile-page"><div className="profile-card"><p>Loading profile data...</p></div></div>;

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>Profile Summary</h1>
        
        <div className="profile-content">
          {serverError && <div className="error-message">{serverError}</div>}
          
          <div className="summary-section">
            <h2>Personal Details</h2>
            <div className="summary-grid">
              <div className="summary-item">
                <label>Full Name</label>
                <p>{profileData?.name || '-'}</p>
              </div>
              <div className="summary-item">
                <label>Email</label>
                <p>{profileData?.email || '-'}</p>
              </div>
              <div className="summary-item">
                <label>Date of Birth</label>
                <p>{profileData?.dateOfBirth ? new Date(profileData.dateOfBirth).toLocaleDateString() : '-'}</p>
              </div>
              <div className="summary-item">
                <label>Gender</label>
                <p>{profileData?.gender || '-'}</p>
              </div>
              <div className="summary-item">
                <label>Blood Group</label>
                <p>{profileData?.bloodGroup || '-'}</p>
              </div>
              <div className="summary-item">
                <label>Nationality</label>
                <p>{profileData?.nationality || '-'}</p>
              </div>
            </div>
          </div>

          <div className="summary-section">
            <h2>Contact Details</h2>
            <div className="summary-grid">
              <div className="summary-item">
                <label>Phone Number</label>
                <p>{profileData?.phoneNumber || '-'}</p>
              </div>
              <div className="summary-item">
                <label>Address</label>
                <p>
                  {profileData?.address ? 
                    `${profileData.address.street}, ${profileData.address.city}, ${profileData.address.state} - ${profileData.address.pincode}` 
                    : '-'}
                </p>
              </div>
              <div className="summary-item full-width">
                <label>Emergency Contact</label>
                <p>
                  {profileData?.emergencyContact ? 
                    `${profileData.emergencyContact.name} (${profileData.emergencyContact.relation}) - ${profileData.emergencyContact.phone}` 
                    : '-'}
                </p>
              </div>
            </div>
          </div>

          <div className="summary-section">
            <h2>Academic Details</h2>
            <div className="summary-grid">
              <div className="summary-item">
                <label>Roll Number</label>
                <p>{profileData?.rollNumber || '-'}</p>
              </div>
              <div className="summary-item">
                <label>Branch</label>
                <p>{profileData?.branch || '-'}</p>
              </div>
              <div className="summary-item">
                <label>Semester</label>
                <p>{profileData?.semester || '-'}</p>
              </div>
              <div className="summary-item">
                <label>College Name</label>
                <p>{profileData?.collegeName || '-'}</p>
              </div>
            </div>
          </div>

          <div className="summary-section">
            <h2>Subscription Plan</h2>
            <div className="summary-grid">
              <div className="summary-item">
                <label>Selected Plan</label>
                <p>{profileData?.subscriptionPlan === 'monthly' ? 'Monthly Plan (₹2500/month)' : 'Semester Plan (₹15000/4 months)'}</p>
              </div>
              <div className="summary-item">
                <label>Price</label>
                <p>₹{profileData?.subscriptionPrice || '-'}</p>
              </div>
            </div>
          </div>

          <div className="confirmation-note">
            <h3>✓ Profile Completion</h3>
            <p>Your profile is now complete. Click the button below to finalize your registration and start using MessMate.</p>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="btn-secondary" 
              onClick={() => navigate('/profile/subscription')}
            >
              Back to Edit
            </button>
            <button 
              type="button"
              className="btn-success"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? 'Completing...' : 'Complete & Go to Dashboard'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
