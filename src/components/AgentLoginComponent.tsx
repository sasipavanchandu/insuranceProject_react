import React, { useState } from 'react';
import axios from 'axios';
import './AgentLoginComponent.css'; // Import the shared CSS file
import { useNavigate } from 'react-router-dom';

// Define the expected structure of the API response
interface ApiResponse {
  success: boolean;
  message?: string;
  data?: any; // Optional data returned by the API (if applicable)
}

const AgentLoginComponent: React.FC = () => {
  const [step, setStep] = useState<'login' | 'otp'>('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    otp: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const response = await axios.post<ApiResponse>('http://vjeemys48:7000/otp', {
        email: formData.email,
        password: formData.password,
      });

      if (response.data.success) {
        setMessage('OTP sent to your email!');
        setStep('otp');
      } else {
        setError(response.data.message || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('Error during login. Please try again.');
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const response = await axios.post<ApiResponse>('http://vjeemys48:7000/otp/validate', {
        email: formData.email,
        otp: formData.otp,
      });

      if (response.data.success) {
        setMessage('Login successful!');
        navigate('/dashboard'); // Redirect to the dashboard on successful login
        // Redirect or perform further actions
      } else {
        setError(response.data.message || 'Invalid OTP. Please try again.');
      }
    } catch (err) {
      setError('Error during OTP verification. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {step === 'login' && (
          <>
            <h4>Login</h4>
            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password:</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit">Login</button>
            </form>
          </>
        )}

        {step === 'otp' && (
          <>
            <h4>Enter OTP</h4>
            <form onSubmit={handleOtpSubmit}>
              <div className="form-group">
                <label>OTP:</label>
                <input
                  type="text"
                  name="otp"
                  value={formData.otp}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit">Verify OTP</button>
            </form>
          </>
        )}

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
};

export default AgentLoginComponent;