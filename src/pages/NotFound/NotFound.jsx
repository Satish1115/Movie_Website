import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';
import logo from '../../assets/logo.png';

const NotFound = () => {
  return (
    <div className="not-found">
      <div className="not-found-nav">
        <Link to="/"><img src={logo} alt="Netflix Logo" className="logo" /></Link>
      </div>
      <div className="not-found-content">
        <h1>Lost your way?</h1>
        <p>Sorry, we can't find that page. You'll find lots to explore on the home page.</p>
        <Link to="/" className="btn-home">Netflix Home</Link>
        <div className="error-code">
          <span>Error Code <strong>NSES-404</strong></span>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
