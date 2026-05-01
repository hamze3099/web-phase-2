import React from 'react';

const Contact: React.FC = () => {
  return (
    <>
      {/* PAGE HEADER */}
      <div className="bg-dark text-white py-5">
        <div className="container text-center py-3">
          <h1 className="display-5 fw-bold">Get In Touch</h1>
          <p className="lead text-secondary">Our Beirut-based team is here to help — any time, any day</p>
        </div>
      </div>

      {/* CONTACT CARDS */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4 justify-content-center mb-5">
            <div className="col-md-3">
              <div className="card border-0 shadow-sm text-center p-4 h-100">
                <i className="bi bi-telephone-fill text-success fs-1 mb-3"></i>
                <h6 className="fw-bold">Call Us</h6>
                <p className="text-muted small mb-1">Main Office (Beirut)</p>
                <p className="fw-bold mb-0">+961 1 234 567</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 shadow-sm text-center p-4 h-100">
                <i className="bi bi-whatsapp text-success fs-1 mb-3"></i>
                <h6 className="fw-bold">WhatsApp</h6>
                <p className="text-muted small mb-1">Instant messaging, 24/7</p>
                <p className="fw-bold mb-0">+961 70 123 456</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 shadow-sm text-center p-4 h-100">
                <i className="bi bi-envelope-fill text-success fs-1 mb-3"></i>
                <h6 className="fw-bold">Email</h6>
                <p className="text-muted small mb-1">We reply within 2 hours</p>
                <p className="fw-bold mb-0">info@cedardrive.lb</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 shadow-sm text-center p-4 h-100">
                <i className="bi bi-geo-alt-fill text-success fs-1 mb-3"></i>
                <h6 className="fw-bold">Head Office</h6>
                <p className="text-muted small mb-1">Visit us in person</p>
                <p className="fw-bold mb-0">142 Hamra St., Beirut</p>
              </div>
            </div>
          </div>

          {/* FORM + INFO */}
          <div className="row g-4">
            {/* CONTACT FORM */}
            <div className="col-lg-7">
              <div className="card border-0 shadow p-4 p-md-5">
                <h4 className="fw-bold mb-1">Send Us a Message</h4>
                <p className="text-muted small mb-4">Fill out the form and our team will get back to you within 2 hours on business days.</p>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Full Name</label>
                    <input type="text" className="form-control" placeholder="Nour Mansour" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Phone Number</label>
                    <div className="input-group">
                      <span className="input-group-text">+961</span>
                      <input type="tel" className="form-control" placeholder="03 456 789" />
                    </div>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Email Address</label>
                    <input type="email" className="form-control" placeholder="nour@example.com" />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Subject</label>
                    <select className="form-select">
                      <option>Rental Inquiry</option>
                      <option>Booking Modification</option>
                      <option>Cancellation Request</option>
                      <option>Invoice / Billing</option>
                      <option>Insurance Claim</option>
                      <option>General Question</option>
                      <option>Feedback / Complaint</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Your Message</label>
                    <textarea className="form-control" rows={5} placeholder="e.g. I'd like to inquire about renting a 4x4 for a week in August 2026. We'll be driving from Beirut to Baalbek and Akkar..."></textarea>
                  </div>
                  <div className="col-12">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="newsletter" />
                      <label className="form-check-label small" htmlFor="newsletter">Subscribe to CedarDrive offers and promotions for 2026</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-success btn-lg w-100 fw-bold">
                      <i className="bi bi-send-fill me-2"></i>Send Message
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* SIDEBAR INFO */}
            <div className="col-lg-5">
              {/* Office Info */}
              <div className="card border-0 shadow p-4 mb-4">
                <h5 className="fw-bold mb-3"><i className="bi bi-building text-success me-2"></i>Head Office – Hamra, Beirut</h5>
                <img 
                  src="https://media.istockphoto.com/id/473253024/photo/hamra-street-beirut-centre-strand.jpg?s=612x612&w=0&k=20&c=IMPWG0I0IsFtk0mTW75qUbTzBXcAVqtEAa4vdQpqrZk=" 
                  className="img-fluid rounded mb-3" 
                  alt="Beirut Office" 
                />
                <ul className="list-unstyled small">
                  <li className="mb-2"><i className="bi bi-geo-alt-fill text-success me-2"></i>142 Hamra Street, Hamra District, Beirut, Lebanon</li>
                  <li className="mb-2"><i className="bi bi-clock-fill text-success me-2"></i>Mon – Sun: 08:00 – 22:00 (Year-round)</li>
                  <li className="mb-2"><i className="bi bi-telephone-fill text-success me-2"></i>+961 1 234 567</li>
                  <li className="mb-2"><i className="bi bi-envelope-fill text-success me-2"></i>info@cedardrive.lb</li>
                  <li><i className="bi bi-globe text-success me-2"></i>www.cedardrive.lb</li>
                </ul>
              </div>

              {/* Social Media */}
              <div className="card border-0 shadow p-4 mb-4">
                <h5 className="fw-bold mb-3"><i className="bi bi-share-fill text-success me-2"></i>Follow Us</h5>
                <div className="d-grid gap-2">
                  <button type="button" className="btn btn-outline-primary btn-sm text-start">
                    <i className="bi bi-facebook me-2"></i>CedarDrive Lebanon on Facebook
                  </button>
                  <button type="button" className="btn btn-outline-danger btn-sm text-start">
                    <i className="bi bi-instagram me-2"></i>@cedardrive.lb on Instagram
                  </button>
                  <button type="button" className="btn btn-outline-info btn-sm text-start">
                    <i className="bi bi-twitter-x me-2"></i>@CedarDriveLB on X
                  </button>
                  <button type="button" className="btn btn-outline-success btn-sm text-start">
                    <i className="bi bi-whatsapp me-2"></i>WhatsApp Business: +961 70 123 456
                  </button>
                </div>
              </div>

              {/* Emergency */}
              <div className="card border-0 bg-danger text-white p-4">
                <h5 className="fw-bold"><i className="bi bi-exclamation-triangle-fill me-2"></i>Roadside Emergency?</h5>
                <p className="small mb-2">If you experience a breakdown or accident anywhere in Lebanon, call our emergency line immediately.</p>
                <p className="fs-4 fw-bold mb-1"><i className="bi bi-telephone-fill me-2"></i>+961 76 999 000</p>
                <p className="small mb-0">Available 24 hours — 365 days a year. We'll reach you within 45 minutes anywhere in Lebanon.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Frequently Asked Questions</h2>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="accordion shadow" id="faqAccordion">

                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                      What documents do I need to rent a car in Lebanon?
                    </button>
                  </h2>
                  <div id="faq1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">
                      Lebanese nationals need a valid Lebanese driving licence and national ID card. International visitors need a valid passport, an international driving permit (IDP), and their home country licence. All documents must be valid through the rental return date.
                    </div>
                  </div>
                </div>

                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                      Can I pay in Lebanese Pounds (LBP)?
                    </button>
                  </h2>
                  <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">
                      Yes! We accept Lebanese Pounds at the official LBP/USD rate published by Banque du Liban. We also accept USD cash and major credit cards (Visa/Mastercard). Prices are listed in USD for clarity, with the LBP equivalent shown at checkout.
                    </div>
                  </div>
                </div>

                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                      What is the minimum age to rent a car?
                    </button>
                  </h2>
                  <div id="faq3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">
                      The minimum age is 21 years old with at least 1 year of driving experience. Drivers aged 21–24 may be subject to a young driver surcharge of $10/day. Luxury and SUV vehicles require drivers to be at least 25 years old.
                    </div>
                  </div>
                </div>

                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
                      Can I cancel or modify my booking?
                    </button>
                  </h2>
                  <div id="faq4" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">
                      Free cancellation is available up to 48 hours before your rental start date. Cancellations made within 48 hours will incur a fee of $20. Booking modifications (date/vehicle changes) can be made free of charge up to 24 hours before pickup, subject to availability.
                    </div>
                  </div>
                </div>

                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
                      Do your vehicles cover the entire Lebanese territory?
                    </button>
                  </h2>
                  <div id="faq5" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">
                      Yes. Our vehicles may be driven anywhere within Lebanon — from Akkar in the north to Tyre in the south, and through the Bekaa Valley. Cross-border trips to Syria, Israel, or other countries are strictly prohibited under our rental agreement.
                    </div>
                  </div>
                </div>

                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq6">
                      Is fuel included in the rental price?
                    </button>
                  </h2>
                  <div id="faq6" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">
                      Vehicles are provided with a full tank and must be returned with a full tank. If the car is returned with less fuel, a refuelling fee plus a service charge will apply. Petrol prices in Lebanon as of 2026 are approximately $1.20/litre at official petrol stations.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
