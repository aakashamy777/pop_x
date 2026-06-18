import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper fade-in">
      <div className="card">
        <div className="landing-content">
          <h1 className="landing-heading">Welcome to PopX</h1>
          <p className="landing-subtitle">
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit,
          </p>
          
          <div className="landing-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/signup')}
            >
              Create Account
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => navigate('/login')}
            >
              Already Registered? Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
