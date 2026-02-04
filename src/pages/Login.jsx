import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin } from '../services/api';
import '../App.css';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState(''); // New state for success message
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setSuccessMessage(''); // Clear any previous success message
    setLoading(true);
    try {
      const response = await adminLogin({ email, password });
      console.log('Login successful:', response);

      setSuccessMessage(response.msg || 'Login successful! Redirecting to OTP verification...'); // Set success message
      setTimeout(() => {
        navigate('/otp-verification', { state: { email: response.data.email } }); // Navigate to OTP page with email
      }, 1500); // 1.5 seconds delay to show message
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-form">
          <h1>Login</h1>
          {error && <p className="error-message">{error}</p>}
          {successMessage && <p className="success-message">{successMessage}</p>} {/* Display success message */}
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
          <button onClick={handleLogin} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>
        <div className="login-image">
          <img src="/images/Screenshot (441).png" alt="Login Image" />
        </div>
      </div>
    </div>
  );
};

export default Login;
