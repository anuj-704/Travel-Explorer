import React, { useState } from 'react';
import './LoginPage.css';

const LoginPage = () => {
  const [userType, setUserType] = useState('guest'); // 'guest' or 'tenants'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (userType === 'guest') {
      // Logic for guest login
      console.log('Guest login:', formData);
    } else {
      // Logic for tenants login
      console.log('Tenants login:', formData);
    }
  };

  return (
    <div className="login-container">
      <div className="login-tabs">
        <button
          className={userType === 'guest' ? 'active' : ''}
          onClick={() => setUserType('guest')}
        >
          Guest Login
        </button>
        <button
          className={userType === 'tenants' ? 'active' : ''}
          onClick={() => setUserType('tenants')}
        >
          Tenants Login
        </button>
      </div>

      <div className="login-form">
        <h2>{userType === 'guest' ? 'Guest Login' : 'Tenants Login'}</h2>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        <button onClick={handleLogin}>
          {userType === 'guest' ? 'Find Accommodation' : 'Manage Properties'}
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
