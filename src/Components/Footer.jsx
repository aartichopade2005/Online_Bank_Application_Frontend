import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
     <footer className="smart-footer">
      <div className="container">

        <div className="row align-items-center">

          <div className="col-md-6 footer-left">
            <h6>
              <i className="bi bi-bank2"></i> SmartBank
            </h6>

            <p>
              Banking made simple, safe and secure.
            </p>
          </div>

          <div className="col-md-6 footer-right">
            <p>
              © {new Date().getFullYear()} SmartBank
            </p>

            <div className="footer-links">
              <Link to="/about">Privacy</Link>
              <span>|</span>
              <Link to="/about">Terms</Link>
              <span>|</span>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer