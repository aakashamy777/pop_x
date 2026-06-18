import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

export default function Signup() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [agency, setAgency] = useState('yes');
  
  const [showPassword, setShowPassword] = useState(false);

  const isFormFilled = fullName.trim() !== '' && phone.trim() !== '' && email.trim() !== '' && password.trim() !== '';

  const handleSignup = (e) => {
    e.preventDefault();
    if (isFormFilled) {
      navigate('/profile', { state: { name: fullName, email: email } });
    }
  };

  return (
    <div className="page-wrapper fade-in">
      <div className="card signup-card">
        <div className="signup-content">
          <h1 className="signup-heading">Create your<br />PopX account</h1>
          
          <form className="signup-form" onSubmit={handleSignup} noValidate>
            <div className="signup-form-fields">
              <div className="input-group">
                <label className="input-label">Full Name<span className="asterisk">*</span></label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Enter your full name" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              
              <div className="input-group">
                <label className="input-label">Phone number<span className="asterisk">*</span></label>
                <input 
                  type="tel" 
                  className="input-field" 
                  placeholder="Enter phone number" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              
              <div className="input-group">
                <label className="input-label">Email address<span className="asterisk">*</span></label>
                <input 
                  type="email" 
                  className="input-field" 
                  placeholder="Enter email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              
              <div className="input-group">
                <label className="input-label">Password<span className="asterisk">*</span></label>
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
              
              <div className="input-group">
                <label className="input-label">Company name</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Enter company name" 
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
            </div>

            <div className="radio-group">
              <div className="radio-label">Are you an Agency?<span className="asterisk">*</span></div>
              <div className="radio-options">
                <label className="radio-option">
                  <input 
                    type="radio" 
                    name="agency" 
                    value="yes" 
                    checked={agency === 'yes'}
                    onChange={(e) => setAgency(e.target.value)}
                  />
                  Yes
                </label>
                <label className="radio-option">
                  <input 
                    type="radio" 
                    name="agency" 
                    value="no" 
                    checked={agency === 'no'}
                    onChange={(e) => setAgency(e.target.value)}
                  />
                  No
                </label>
              </div>
            </div>
            
            <div className="btn-signup-wrapper">
              <button type="submit" className={`btn-signup ${isFormFilled ? 'active' : ''}`}>
                Create Account
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
