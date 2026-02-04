import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../App.css';

import { verifyOTP } from '../services/api';

const OTPVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    } else {
      // If email is not passed, redirect to login
      navigate('/');
    }
  }, [location.state, navigate]);

  const handleVerify = async () => {
    setError('');
    setSuccessMessage('');
    setLoading(true);
    try {
      const response = await verifyOTP({ email, otp });
      console.log('OTP verification successful:', response);

      // Store user data and tokens in localStorage
      localStorage.setItem('user', JSON.stringify(response.data));
      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);

      setSuccessMessage(response.msg || 'OTP Verified Successfully!');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      console.error('OTP verification error:', err);
      setError(err.message || 'Invalid OTP or something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-form">
          <h1>OTP Verification</h1>
          {error && <p className="error-message">{error}</p>}
          {successMessage && <p className="success-message">{successMessage}</p>}
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Email"
            value={email}
            readOnly // Email should not be editable
          />
          <label htmlFor="otp">OTP</label>
          <input
            type="text"
            id="otp"
            placeholder="Enter your OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            disabled={loading}
          />
          <button onClick={handleVerify} disabled={loading}>
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </div>
        <div className="login-image">
          <img src="/images/Screenshot (441).png" alt="OTP Verification" />
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
