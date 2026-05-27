import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileProgressBar from '../components/ProfileProgressBar';
import api from '../services/api';
import '../styles/ProfilePages.css';

const ContactDetails = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    phoneNumber: '',
    address: {
      street: '',
      city: '',
      state: '',
      pincode: '',
    },
    emergencyContact: {
      name: '',
      phone: '',
      relation: '',
    },
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.phoneNumber) newErrors.phoneNumber = 'Phone number is required';
    if (!/^[0-9]{10}$/.test(formData.phoneNumber)) newErrors.phoneNumber = 'Phone must be 10 digits';
    
    if (!formData.address.street) newErrors.street = 'Street address is required';
    if (!formData.address.city) newErrors.city = 'City is required';
    if (!formData.address.state) newErrors.state = 'State is required';
    if (!formData.address.pincode) newErrors.pincode = 'Pincode is required';
    if (!/^[0-9]{6}$/.test(formData.address.pincode)) newErrors.pincode = 'Pincode must be 6 digits';
    
    if (!formData.emergencyContact.name) newErrors.ecName = 'Emergency contact name is required';
    if (!formData.emergencyContact.phone) newErrors.ecPhone = 'Emergency contact phone is required';
    if (!/^[0-9]{10}$/.test(formData.emergencyContact.phone)) newErrors.ecPhone = 'Phone must be 10 digits';
    if (!formData.emergencyContact.relation) newErrors.ecRelation = 'Relationship is required';
    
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

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      address: { ...formData.address, [name]: value }
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleEmergencyChange = (e) => {
    const { name, value } = e.target;
    const fieldName = name.replace('ec', '');
    setFormData({
      ...formData,
      emergencyContact: { ...formData.emergencyContact, [fieldName]: value }
    });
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
      await api.put('/profile/contact', formData);
      localStorage.setItem('profileDraft', JSON.stringify({
        ...JSON.parse(localStorage.getItem('profileDraft') || '{}'),
        contactDetails: formData
      }));
      navigate('/profile/academic');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to update contact details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>Complete Your Profile</h1>
        <ProfileProgressBar currentStep={2} />
        
        <div className="profile-content">
          <h2>Contact Details</h2>
          {serverError && <div className="error-message">{serverError}</div>}
          
          <form onSubmit={handleSubmit}>
            <h3>Phone & Address</h3>
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="10 digit phone number"
                className={errors.phoneNumber ? 'input-error' : ''}
              />
              {errors.phoneNumber && <span className="field-error">{errors.phoneNumber}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  name="street"
                  value={formData.address.street}
                  onChange={handleAddressChange}
                  placeholder="Street address"
                  className={errors.street ? 'input-error' : ''}
                />
                {errors.street && <span className="field-error">{errors.street}</span>}
              </div>

              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.address.city}
                  onChange={handleAddressChange}
                  placeholder="City"
                  className={errors.city ? 'input-error' : ''}
                />
                {errors.city && <span className="field-error">{errors.city}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>State *</label>
                <input
                  type="text"
                  name="state"
                  value={formData.address.state}
                  onChange={handleAddressChange}
                  placeholder="State"
                  className={errors.state ? 'input-error' : ''}
                />
                {errors.state && <span className="field-error">{errors.state}</span>}
              </div>

              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.address.pincode}
                  onChange={handleAddressChange}
                  placeholder="6 digit pincode"
                  className={errors.pincode ? 'input-error' : ''}
                />
                {errors.pincode && <span className="field-error">{errors.pincode}</span>}
              </div>
            </div>

            <h3>Emergency Contact</h3>
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="ecName"
                value={formData.emergencyContact.name}
                onChange={handleEmergencyChange}
                placeholder="Full name"
                className={errors.ecName ? 'input-error' : ''}
              />
              {errors.ecName && <span className="field-error">{errors.ecName}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  name="ecPhone"
                  value={formData.emergencyContact.phone}
                  onChange={handleEmergencyChange}
                  placeholder="10 digit phone"
                  className={errors.ecPhone ? 'input-error' : ''}
                />
                {errors.ecPhone && <span className="field-error">{errors.ecPhone}</span>}
              </div>

              <div className="form-group">
                <label>Relationship *</label>
                <input
                  type="text"
                  name="ecRelation"
                  value={formData.emergencyContact.relation}
                  onChange={handleEmergencyChange}
                  placeholder="e.g., Mother, Father, Brother"
                  className={errors.ecRelation ? 'input-error' : ''}
                />
                {errors.ecRelation && <span className="field-error">{errors.ecRelation}</span>}
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={() => navigate('/profile/personal')}>
                Back
              </button>
              <button 
                type="submit" 
                className="btn-primary"
                disabled={loading}
              >
                {loading ? 'Saving...' : 'Continue to Academic Details'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
