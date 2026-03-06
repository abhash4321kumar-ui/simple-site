import React from 'react'

const Topmain = () => {
  return (
    <div>
         <section className="hero-section">
        <nav className="navbar">
          <div className="nav-logo">c<span className="logo-dot">◉</span>mpatto</div>
          <ul className="nav-links">
            <li>Who we are</li>
            <li>The challenges</li>
            <li>Our process</li>
            <li>Why choose us</li>
          </ul>
          <button className="nav-btn">Contact us</button>
          <button className="nav-hamburger" aria-label="menu">☰</button>
        </nav>

        <div className="hero-bottom">
          <div className="hero-bottom-left">
            <h1>Bringing Simplicity <br /> In The Furnishing Market</h1>
          </div>
          <div className="hero-bottom-right">
            <p>Compatto simplifies the complex process of furnishing all-inclusive, boutique & high-end hotels, and luxury residences in Greece & Cyprus.</p>
            <button className="hero-cta">Start Your Furnishing Journey</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Topmain