import React from 'react'

const Wcsection = () => {
  return (
    <div>
       <section className="wc-section">
        <h2 className="section-heading">
          Why <span>Choose</span> Compatto
        </h2>

        <div className="wc-grid">
          <div className="wc-card wc-light">
            <h4 className="wc-title">End-to-End Solutions</h4>
            <p className="wc-desc">We manage every aspect of your furnishing project, saving you time and resources.</p>
            <div className="wc-img-wrap">
              <img src="https://images.unsplash.com/photo-1618220048045-10a6dbdf83e0?w=400&q=80" alt="solutions" className="wc-thumb" />
            </div>
          </div>

          <div className="wc-card wc-light wc-center">
            <h4 className="wc-title">After-Sales Support</h4>
            <p className="wc-desc">We are committed to providing ongoing support &amp; after-sales service to address any future needs or concerns.</p>
          </div>

          <div className="wc-card wc-dark">
            <h4 className="wc-title wc-title-light">No Variety Restrictions</h4>
            <p className="wc-desc wc-desc-light">We partner with any vendor meeting our quality standards, providing the broadest selection of furniture solutions to suit your needs and preferences.</p>
          </div>

          <div className="wc-card wc-img-card">
            <img src="https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80" alt="superior quality" className="wc-bg-img" />
            <div className="wc-overlay">
              <h4 className="wc-title wc-title-light">Superior Quality</h4>
              <p className="wc-desc wc-desc-light">Our partnerships with the best suppliers grant us access to the finest materials, craftsmanship, and quality control processes.</p>
            </div>
          </div>

          <div className="wc-card wc-light wc-bespoke">
            <h4 className="wc-title">Bespoke Furniture</h4>
            <p className="wc-desc">We specialize in sourcing custom-made furniture pieces that perfectly match your unique vision and requirements.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Wcsection
