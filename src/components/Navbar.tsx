import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    console.log('Toggle clicked, current state:', isNavOpen);
    setIsNavOpen(!isNavOpen);
  };

  const closeNav = () => {
    console.log('Closing nav');
    setIsNavOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/" onClick={closeNav}>
          <i className="bi bi-tree-fill text-success me-2"></i>CedarDrive
        </Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={toggleNav}
          aria-expanded={isNavOpen}
          aria-label="Toggle navigation"
          style={{ cursor: 'pointer' }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div 
          className={`navbar-collapse ${isNavOpen ? 'show' : 'collapse'}`} 
          id="navMain"
        >
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/fleet">Our Fleet</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/maintenance">Maintenance</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/calculator">Calculator</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/booking">Book Now</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/locations">Locations</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
          </ul>
          <Link to="/booking" className="btn btn-success ms-3" onClick={closeNav}>Reserve a Car</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
