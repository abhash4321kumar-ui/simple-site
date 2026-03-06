import React from 'react'

const Bottommain = () => {
  return (
    <div>
         <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">c<span className="logo-dot">◉</span>mpatto</div>
            <p className="footer-tagline">Simplifying the furnishing experience for hotels and luxury residences across Greece &amp; Cyprus.</p>
            <div className="footer-socials">
              <a href="#" className="social-link">in</a>
              <a href="#" className="social-link">ig</a>
              <a href="#" className="social-link">fb</a>
            </div>
          </div>

          <div className="footer-links-group">
            <h5 className="footer-col-title">Company</h5>
            <ul className="footer-links">
              <li>Who We Are</li>
              <li>The Challenges</li>
              <li>Our Process</li>
              <li>Why Choose Us</li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h5 className="footer-col-title">Services</h5>
            <ul className="footer-links">
              <li>Space Planning</li>
              <li>Sourcing &amp; Procurement</li>
              <li>Installation</li>
              <li>After-Sales Support</li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h5 className="footer-col-title">Contact</h5>
            <ul className="footer-links">
              <li>Athens, Greece</li>
              <li>hello@compatto.gr</li>
              <li>+30 210 000 0000</li>
            </ul>
            <button className="footer-cta">Start Your Journey →</button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Compatto. All rights reserved.</p>
          <p>Privacy Policy · Terms of Use</p>
        </div>
      </footer>
    </div>
  )
}

export default Bottommain