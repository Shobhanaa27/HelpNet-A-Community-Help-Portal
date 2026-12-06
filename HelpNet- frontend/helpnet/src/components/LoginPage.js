import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './LoginPage.css';
import './LoginPage1.css';

const LoginPage = () => {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [message, setMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
 

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://localhost:8080/api/users/login', null, {
        params: { username, password },
      });

      if (response.status === 200) {
        const user = response.data;
        setMessage(`Welcome, ${username}!`);
        setIsLoggedIn(true);
        if (user.role === 'ADMIN') {
            navigate('/admindashboard'); // Navigate to the admin dashboard
        }
       else{// Navigate to /user-options after successful login
         // Pass the username as a URL parameter
         navigate(`/useroptions/${username}`); // Pass the username if needed
      } 
    }else {
        setMessage('Invalid username or password');
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Invalid username or password');
    }
  };

  const handleRegister = async () => {
    try {
      const newUser = { username, password };
      const response = await axios.post('http://localhost:8080/api/users/add', newUser);

      if (response.status === 201) {
        setMessage('User Created');
        setMessage(`Account created for ${response.data.username}`);
        setIsLoggedIn(true);
      } else {
        setMessage('User Created');
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error creating account');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegistering) {
      handleRegister();
    } else {
      handleLogin();
    }
  };

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    
    <div className="login-page">
      {isLoggedIn ? (
        <div className="options">
          <h2>Welcome, {username}!</h2>
          <button onClick={() => window.location.href = '/requestform'}>Post Request</button>
          <button onClick={() => window.location.href = '/requestlist'}>View Help Requests</button>
        </div>
      ) : (
        <div>
          <h2>{isRegistering ? 'Create Account' : 'Login'}</h2>
          <form onSubmit={handleSubmit} className="login-form">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">{isRegistering ? 'Register' : 'Login'}</button>
          </form>
          <p className="message">{message}</p>
          <p onClick={() => setIsRegistering(!isRegistering)}>
            {isRegistering ? 'Already have an account? Login' : 'New user? Create an account'}
          </p>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
