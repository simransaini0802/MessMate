import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileProgressBar from '../components/ProfileProgressBar';
import api from '../services/api';
import '../styles/ProfilePages.css';

const AcademicDetails = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    rollNumber: '',
    branch: '',
    semester: '',
    collegeName: '',
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.rollNumber) newErrors.rollNumber = 'Roll number is required';
    if (!formData.branch) newErrors.branch = 'Branch is required';
    if (!formData.semester) newErrors.semester = 'Semester is required';
    if (!formData.collegeName) newErrors.collegeName = 'College name is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      await api.put('/profile/academic', formData);
      localStorage.setItem('profileDraft', JSON.stringify({
        ...JSON.parse(localStorage.getItem('profileDraft') || '{}'),
        academicDetails: formData
      }));
      navigate('/profile/subscription');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to update academic details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>Complete Your Profile</h1>
        <ProfileProgressBar currentStep={3} />
        
        <div className="profile-content">
          <h2>Academic Details</h2>
          {serverError && <div className="error-message">{serverError}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Roll Number *</label>
                <input
                  type="text"
                  name="rollNumber"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  placeholder="e.g., 21BCS001"
                  className={errors.rollNumber ? 'input-error' : ''}
                />
                {errors.rollNumber && <span className="field-error">{errors.rollNumber}</span>}
              </div>

              <div className="form-group">
                <label>Branch *</label>
                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  className={errors.branch ? 'input-error' : ''}
                >
                  <option value="">Select Branch</option>
                  <option value="Computer Science">Computer Science (CS)</option>
                  <option value="Information Technology">Information Technology (IT)</option>
                  <option value="Electronics & Communication">Electronics & Communication (ECE)</option>
                  <option value="Electrical Engineering">Electrical Engineering (EE)</option>
                  <option value="Mechanical Engineering">Mechanical Engineering (ME)</option>
                  <option value="Civil Engineering">Civil Engineering (CE)</option>
                  <option value="Chemical Engineering">Chemical Engineering (CHE)</option>
                </select>
                {errors.branch && <span className="field-error">{errors.branch}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Semester *</label>
                <select
                  name="semester"
                  value={formData.semester}
                  onChange={handleChange}
                  className={errors.semester ? 'input-error' : ''}
                >
                  <option value="">Select Semester</option>
                  <option value="1">Semester 1</option>
                  <option value="2">Semester 2</option>
                  <option value="3">Semester 3</option>
                  <option value="4">Semester 4</option>
                  <option value="5">Semester 5</option>
                  <option value="6">Semester 6</option>
                  <option value="7">Semester 7</option>
                  <option value="8">Semester 8</option>
                </select>
                {errors.semester && <span className="field-error">{errors.semester}</span>}
              </div>

              <div className="form-group">
                <label>College Name *</label>
                <input
                  type="text"
                  name="collegeName"
                  value={formData.collegeName}
                  onChange={handleChange}
                  placeholder="e.g., IIT Delhi"
                  className={errors.collegeName ? 'input-error' : ''}
                />
                {errors.collegeName && <span className="field-error">{errors.collegeName}</span>}
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={() => navigate('/profile/contact')}>
                Back
              </button>
              <button 
                type="submit" 
                className="btn-primary"
                disabled={loading}
              >
                {loading ? 'Saving...' : 'Continue to Subscription'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AcademicDetails;
