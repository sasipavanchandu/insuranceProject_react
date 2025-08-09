import React, { useState } from 'react';
import './AgentComponent.css'; // Import the CSS file for styling
import { Link } from 'react-router-dom'; // Import Link from react-router-dom

const AgentComponent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    contact: '',
    role: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const validateForm = () => {
    const nameRegex = /^[A-Z][a-z]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{8,}$/;

    if (!nameRegex.test(formData.name)) {
      return 'Name must start with an uppercase character followed by lowercase.';
    }
    if (!emailRegex.test(formData.email)) {
      return 'Invalid email address.';
    }
    if (!passwordRegex.test(formData.password)) {
      return 'Password must contain at least one uppercase, one lowercase, one special symbol, and be at least 8 characters long.';
    }
    if (!formData.contact) {
      return 'Contact number is required.';
    }
    if (formData.role !== 'Agent') {
      return 'Role must be "Agent".';
    }
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    // Simulate successful registration
    setMessage('Registration successful!');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="agent-container">
      <div className="agent-card">
        <h4>Sign up</h4>
          <p> Already have an account ?</p> 
          <Link to="/login">Sign In</Link>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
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
          <div className="form-group">
            <label>Contact Number:</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Role:</label>
            <select name="role" value={formData.role} onChange={handleChange} required>
              <option value="">Select Role</option>
              <option value="Agent">Agent</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
          <button type="submit">Register</button>
        </form>
        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
};

export default AgentComponent;