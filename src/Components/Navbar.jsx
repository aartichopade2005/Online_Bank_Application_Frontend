import React from 'react'
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    
     <nav className="navbar navbar-expand-lg smart-navbar">
      <div className="container">

        <Link className="navbar-brand bank-brand" to="/">
          <i className="bi bi-bank2"></i>
          SmartBank
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#smartNavbar"
          aria-controls="smartNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="smartNavbar">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink to="/" end className="nav-link">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/register" className="nav-link">
                Register
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/login" className="nav-link">
                Login
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className="nav-link">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className="nav-link">
                Contact
              </NavLink>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
  
}

export default Navbar;