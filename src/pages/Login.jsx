import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });

  const isFormFilled = email.trim() !== '' && password.trim() !== '';

  const handleLogin = (e) => {
    e.preventDefault();
    let valid = true;
    const newErrors = { email: '', password: '' };

    if (!email.trim()) {
      newErrors.email = 'This field is required';
      valid = false;
    } else if (!email.includes('@')) {
      newErrors.email = 'Enter a valid email address';
      valid = false;
    }

    if (!password.trim()) {
      newErrors.password = 'This field is required';
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      const derivedName = email.split('@')[0]
        .replace(/[^a-zA-Z0-9 ]/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase())
        .trim() || 'User';
      navigate('/profile', { state: { name: derivedName, email: email } });
    }
  };

  return (
    <div className="page-wrapper fade-in">
      <div className="card login-card">
        <h1 className="login-heading">Signin to your<br/>PopX account</h1>
        <p className="login-subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        
        <form className="login-form" onSubmit={handleLogin} noValidate>
          <div className="input-wrapper">
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <input 
                type="email" 
                className="input-field" 
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {errors.email && <div className="error-text">{errors.email}</div>}
          </div>
          
          <div className="input-wrapper">
            <div className="input-group">
              <label className="input-label">Password</label>
              <input 
                type={showPassword ? 'text' : 'password'} 
                className="input-field" 
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Hide' : 'Show'}
              </div>
            </div>
            {errors.password && <div className="error-text">{errors.password}</div>}
          </div>

          <button type="submit" className={`btn-login ${isFormFilled ? 'active' : ''}`}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
