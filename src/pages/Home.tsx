import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <>
      {/* HERO */}
      <section className="bg-dark text-white py-5 hero-section">
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="badge bg-success mb-3 fs-6 px-3 py-2">🇱🇧 Lebanon's #1 Car Rental</span>
              <h1 className="display-4 fw-bold">Drive Lebanon<br />Your Way in 2026</h1>
              <p className="lead text-secondary mt-3">
                From the mountains of the Chouf to the coastline of Jounieh — explore Lebanon freely with our premium fleet. 
                Transparent pricing, no hidden fees.
              </p>
              <div className="d-flex gap-3 mt-4">
                <Link to="/booking" className="btn btn-success btn-lg px-4">Book Now</Link>
                <Link to="/fleet" className="btn btn-outline-light btn-lg px-4">View Fleet</Link>
              </div>
              <div className="row mt-5 g-3 text-center">
                <div className="col-4">
                  <h3 className="fw-bold text-success">8+</h3>
                  <small className="text-secondary">Locations in Lebanon</small>
                </div>
                <div className="col-4">
                  <h3 className="fw-bold text-success">150+</h3>
                  <small className="text-secondary">Vehicles Available</small>
                </div>
                <div className="col-4">
                  <h3 className="fw-bold text-success">24/7</h3>
                  <small className="text-secondary">Roadside Support</small>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <img 
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80" 
                className="img-fluid rounded-4 shadow-lg" 
                alt="Premium car Lebanon" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* QUICK BOOKING BAR */}
      <section className="bg-success py-4">
        <div className="container">
          <div className="row g-3 align-items-end">
            <div className="col-md-3">
              <label className="form-label text-white fw-semibold">Pick-Up Location</label>
              <select className="form-select">
                <option>Beirut – Downtown</option>
                <option>Beirut – Airport (BEY)</option>
                <option>Jounieh</option>
                <option>Tripoli</option>
                <option>Sidon (Saida)</option>
                <option>Zahle</option>
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label text-white fw-semibold">Pick-Up Date</label>
              <input type="date" className="form-control" defaultValue="2026-06-01" />
            </div>
            <div className="col-md-3">
              <label className="form-label text-white fw-semibold">Return Date</label>
              <input type="date" className="form-control" defaultValue="2026-06-07" />
            </div>
            <div className="col-md-3">
              <Link to="/fleet" className="btn btn-dark w-100 btn-lg fw-bold">Search Cars</Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CEDARDRIVE */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Why Choose CedarDrive?</h2>
            <p className="text-muted">We've been serving Lebanon since 2010 — trusted by thousands of locals and tourists every year.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4">
                <i className="bi bi-telephone-fill text-success fs-1 mb-3"></i>
                <h5 className="fw-bold">Full Insurance Coverage</h5>
                <p className="text-muted">All vehicles include comprehensive insurance. Drive with peace of mind across all Lebanese governorates.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4">
                <i className="bi bi-currency-dollar text-success fs-1 mb-3"></i>
                <h5 className="fw-bold">USD & LBP Pricing</h5>
                <p className="text-muted">Pay in USD or Lebanese Pounds at the official rate. Transparent billing with zero surprises at checkout.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4">
                <i className="bi bi-geo-alt-fill text-success fs-1 mb-3"></i>
                <h5 className="fw-bold">Delivery Anywhere in Lebanon</h5>
                <p className="text-muted">We deliver your car to Beirut, Metn, Keserwan, North Lebanon, Bekaa Valley, and the South.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4">
                <i className="bi bi-telephone-fill text-success fs-1 mb-3"></i>
                <h5 className="fw-bold">24/7 Lebanese Support</h5>
                <p className="text-muted">Our Beirut-based team is available around the clock. Call +961 1 234 567 anytime you need us.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4">
                <i className="bi bi-car-front-fill text-success fs-1 mb-3"></i>
                <h5 className="fw-bold">2025–2026 Model Fleet</h5>
                <p className="text-muted">Brand new vehicles maintained to international standards — from economical hatchbacks to luxury SUVs.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4">
                <i className="bi bi-airplane-fill text-success fs-1 mb-3"></i>
                <h5 className="fw-bold">Airport Fast-Track</h5>
                <p className="text-muted">Skip the queues at Rafic Hariri International Airport. Your car is ready the moment you land.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Popular Lebanese Road Trips</h2>
            <p className="text-muted">Rent a car and discover Lebanon's most beautiful destinations in 2026</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 overflow-hidden shadow">
                <img 
                  src="https://media.tacdn.com/media/attractions-splice-spp-360x240/0a/8b/f8/7a.jpg" 
                  className="card-img-top" 
                  style={{height: "220px", objectFit: "cover"}} 
                  alt="Byblos Lebanon" 
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold">Byblos (Jbeil)</h5>
                  <p className="card-text text-muted small">One of the world's oldest continuously inhabited cities. A 45-min drive from Beirut along the coast.</p>
                  <span className="badge bg-success">North Lebanon</span>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 overflow-hidden shadow">
                <img 
                  src="https://www.snow-forecast.com/system/images/5241/large/faraya-chabrouh.jpg?1619606180" 
                  className="card-img-top" 
                  style={{height: "220px", objectFit: "cover"}} 
                  alt="Faraya Mountains" 
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold">Faraya & Mzaar</h5>
                  <p className="card-text text-muted small">Lebanon's premier ski resort in winter, stunning mountain scenery in summer. 1 hour from Beirut.</p>
                  <span className="badge bg-primary">Mount Lebanon</span>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 overflow-hidden shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/c/c9/Temple_of_Bacchus%2C_Baalbek%2C_Lebanon_%2849890013476%29.jpg" 
                  className="card-img-top" 
                  style={{height: "220px", objectFit: "cover"}} 
                  alt="Baalbek Ruins" 
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold">Baalbek Ruins</h5>
                  <p className="card-text text-muted small">The magnificent Roman temples of Baalbek — a UNESCO World Heritage Site in the Bekaa Valley.</p>
                  <span className="badge bg-warning text-dark">Bekaa Valley</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">What Our Customers Say</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card bg-secondary border-0 p-4 h-100">
                <div className="d-flex align-items-center mb-3">
                  <img src="https://i.pravatar.cc/60?img=11" className="rounded-circle me-3" width="55" alt="Rami K" />
                  <div>
                    <h6 className="mb-0 fw-bold">Rami Khoury</h6>
                    <small className="text-warning">★★★★★</small>
                  </div>
                </div>
                <p className="mb-0 text-light">
                  "Rented a Toyota RAV4 for a week in July 2026. Picked it up at Beirut Airport with zero wait. The car was spotless and fully fuelled. Best car rental in Lebanon!"
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-secondary border-0 p-4 h-100">
                <div className="d-flex align-items-center mb-3">
                  <img src="https://i.pravatar.cc/60?img=5" className="rounded-circle me-3" width="55" alt="Lara S" />
                  <div>
                    <h6 className="mb-0 fw-bold">Lara Saleh</h6>
                    <small className="text-warning">★★★★★</small>
                  </div>
                </div>
                <p className="mb-0 text-light">
                  "We drove from Beirut to Baalbek and then down to Tyre. CedarDrive's 24/7 support saved us when we had a flat tyre near Zahle. Amazing service!"
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-secondary border-0 p-4 h-100">
                <div className="d-flex align-items-center mb-3">
                  <img src="https://i.pravatar.cc/60?img=33" className="rounded-circle me-3" width="55" alt="Georges A" />
                  <div>
                    <h6 className="mb-0 fw-bold">Georges Abi Nader</h6>
                    <small className="text-warning">★★★★☆</small>
                  </div>
                </div>
                <p className="mb-0 text-light">
                  "Fair USD pricing and they accepted LBP too. The Kia Sportage was perfect for the Chouf mountain roads. Will rent again for Christmas 2026."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="py-4 bg-success text-white text-center">
        <div className="container">
          <h4 className="fw-bold mb-1">🎉 Summer 2026 Special — Up to 30% Off!</h4>
          <p className="mb-3">Book any car for 5+ days between June 15 and August 31, 2026 and save big.</p>
          <Link to="/booking" className="btn btn-dark btn-lg px-5">Claim Offer</Link>
        </div>
      </section>
    </>
  );
};

export default Home;
