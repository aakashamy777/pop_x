import React from 'react';
import { useLocation } from 'react-router-dom';
import './Profile.css';

export default function Profile() {
  const location = useLocation();
  const { name, email } = location.state || { name: 'Marry Doe', email: 'Marry@Gmail.Com' };
  
  const initials = name.split(' ').filter(Boolean).map(w => w[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="page-wrapper fade-in">
      <div className="card profile-card">
        <h2 className="profile-heading">Account Settings</h2>
        
        <div className="user-info-row">
          <div className="avatar-wrapper">
            {initials}
            <div className="avatar-edit-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="10px" height="10px">
                <path d="M4 4h3l2-2h6l2 2h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>
              </svg>
            </div>
          </div>
          
          <div className="user-text">
            <span className="user-name">{name}</span>
            <span className="user-email">{email}</span>
          </div>
        </div>
        
        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
        
        <div className="profile-divider"></div>
      </div>
    </div>
  );
}
