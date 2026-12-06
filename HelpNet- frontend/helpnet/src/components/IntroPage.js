import React from 'react';
import { useNavigate } from 'react-router-dom';
import './IntroPage.css';

const IntroPage = () => {
  const navigate = useNavigate();

  // Function to navigate to the login page when the button is clicked
  const handleGetStarted = () => {
    navigate('/login');
  };

  return (
    <div className="intro-page">
      <h1>Welcome to HelpNet</h1>
      <p>
        HelpNet is a community portal designed to connect people who need medical assistance 
        with those in their area who can offer help. Whether you need immediate support or 
        wish to extend a helping hand, HelpNet brings our community closer together.
      </p>
      <p>
        Simply log in to post your request or browse requests from others. With HelpNet, 
        getting or giving help is just a few clicks away!
      </p>
      <button className="get-started-button" onClick={handleGetStarted}>
        Get Started
      </button>
    </div>
  );
};

export default IntroPage;
