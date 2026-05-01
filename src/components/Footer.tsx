import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-secondary py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-3">
            <h5 className="text-white fw-bold">
              <i className="bi bi-tree-fill text-success me-2"></i>CedarDrive
            </h5>
            <p className="small mt-2">
              Lebanon's trusted car rental service since 2010. Serving all Lebanese governorates with pride.
            </p>
          </div>
          <div className="col-md-3">
            <h6 className="text-white fw-semibold">Quick Links</h6>
            <ul className="list-unstyled small mt-2">
              <li>
                <Link to="/" className="text-secondary text-decoration-none">Home</Link>
              </li>
              <li>
                <Link to="/fleet" className="text-secondary text-decoration-none">Our Fleet</Link>
              </li>
              <li>
                <Link to="/maintenance" className="text-secondary text-decoration-none">Maintenance</Link>
              </li>
              <li>
                <Link to="/calculator" className="text-secondary text-decoration-none">Calculator</Link>
              </li>
              <li>
                <Link to="/booking" className="text-secondary text-decoration-none">Book Now</Link>
              </li>
              <li>
                <Link to="/locations" className="text-secondary text-decoration-none">Locations</Link>
              </li>
              <li>
                <Link to="/contact" className="text-secondary text-decoration-none">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <h6 className="text-white fw-semibold">Locations</h6>
            <ul className="list-unstyled small mt-2">
              <li>Beirut International Airport</li>
              <li>Hamra, Beirut</li>
              <li>Downtown Beirut</li>
              <li>Jounieh</li>
              <li>Tripoli</li>
              <li>Zahle, Bekaa</li>
            </ul>
          </div>
          <div className="col-md-3">
            <h6 className="text-white fw-semibold">Contact</h6>
            <ul className="list-unstyled small mt-2">
              <li><i className="bi bi-telephone me-2"></i>+961 1 234 567</li>
              <li><i className="bi bi-whatsapp me-2 text-success"></i>+961 70 123 456</li>
              <li><i className="bi bi-envelope me-2"></i>info@cedardrive.lb</li>
              <li><i className="bi bi-geo-alt me-2"></i>Hamra St., Beirut, Lebanon</li>
            </ul>
          </div>
        </div>
        <hr className="border-secondary mt-4" />
        <div className="text-center small">
          © 2026 CedarDrive Lebanon. All rights reserved. | Reg. No. 12345 – Ministry of Tourism Lebanon
        </div>
      </div>
    </footer>
  );
};

export default Footer;
