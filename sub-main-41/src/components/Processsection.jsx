import React from 'react'

const Processsection = () => {
    return (
        <div>
            <section className="process-section">
                <h2 className="section-heading">
                    How We <span>Simplify</span> Your <br /> Furnishing Experience
                </h2>

                <div className="process-card">
                    <div className="card-left">
                        <div className="inactive-steps">
                            <div className="inactive-row">1. Initial Consultation</div>
                            <div className="inactive-row">2. Space Planning &amp; Design</div>
                            <div className="inactive-row">3. Sourcing &amp; Procurement</div>
                            <div className="inactive-row">4. Delivery &amp; Installation</div>
                        </div>
                        <div className="active-content">
                            <p className="step-number">5</p>
                            <h3 className="step-title">
                                After-Sales <span>Support</span> <br /> and <span>Maintenance</span>
                            </h3>
                            <p className="step-desc">
                                Our commitment to your satisfaction extends beyond the final installation. We conduct a thorough final walkthrough to ensure your satisfaction, and also offer comprehensive after-sales support for warranty claims, maintenance, and care instructions.
                            </p>
                        </div>
                    </div>

                    <div className="card-right">
                        <img className="img-small" src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80" alt="step 1" />
                        <img className="img-small" src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80" alt="step 2" />
                        <img className="img-small" src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80" alt="step 3" />
                        <img className="img-main" src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80" alt="step 5 active" />
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Processsection