import React from 'react'

const Whosection = () => {
  return (
    <div>
        <section className="who-section">
        <div className="who-stats">
          <p className="stats-label">OUR COMPANY<br />IN NUMBERS</p>
          <div className="stats-divider"></div>
          <div className="stat-item">
            <h2>150+</h2>
            <p>Furniture Suppliers</p>
          </div>
          <div className="stat-item">
            <h2>15+</h2>
            <p>Years of Industry Experience</p>
          </div>
        </div>

        <div className="who-content">
          <div className="who-text">
            <h2>Who <span>We Are</span></h2>
            <p>At Compatto, we understand the challenges of creating exceptional spaces that blend elegance, quality, and functionality.</p>
            <br />
            <p>As Greece's premier furniture solutions provider, we've made it our mission to simplify the furnishing process, ensuring that every project is executed flawlessly from initial consultation to final installation.</p>
          </div>
          <div className="who-image"></div>
        </div>
      </section>
    </div>
  )
}

export default Whosection