import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

export default function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/profile');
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
                />
              </div>
              
              <div className="input-group">
                <label className="input-label">Phone number<span className="asterisk">*</span></label>
                <input 
                  type="tel" 
                  className="input-field" 
                  placeholder="Enter phone number" 
                />
              </div>
              
              <div className="input-group">
                <label className="input-label">Email address<span className="asterisk">*</span></label>
                <input 
                  type="email" 
                  className="input-field" 
                  placeholder="Enter email address" 
                />
              </div>
              
              <div className="input-group">
                <label className="input-label">Password<span className="asterisk">*</span></label>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  className="input-field" 
                  placeholder="Enter password" 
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
                />
              </div>
            </div>

            <div className="radio-group">
              <div className="radio-label">Are you an Agency?<span className="asterisk">*</span></div>
              <div className="radio-options">
                <label className="radio-option">
                  <input type="radio" name="agency" value="yes" defaultChecked />
                  Yes
                </label>
                <label className="radio-option">
                  <input type="radio" name="agency" value="no" />
                  No
                </label>
              </div>
            </div>
            
            <div className="btn-signup-wrapper">
              <button type="submit" className="btn-signup">
                Create Account
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
