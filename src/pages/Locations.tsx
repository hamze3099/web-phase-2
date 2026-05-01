import React from 'react';

const Locations: React.FC = () => {
  return (
    <>
      {/* PAGE HEADER */}
      <div className="bg-dark text-white py-5">
        <div className="container text-center py-3">
          <h1 className="display-5 fw-bold">Our Locations Across Lebanon</h1>
          <p className="lead text-secondary">8 branches covering all Lebanese governorates — from Akkar to Tyre</p>
        </div>
      </div>

      {/* MAP PLACEHOLDER */}
      <div className="bg-secondary" style={{height: "350px", position: "relative", overflow: "hidden"}}>
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1400&q=80" 
          className="w-100 h-100" 
          style={{objectFit: "cover", opacity: "0.5"}} 
          alt="Lebanon map aerial" 
        />
        <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
          <i className="bi bi-map-fill fs-1 text-success"></i>
          <h4 className="fw-bold mt-2">Interactive Map</h4>
          <p>8 CedarDrive branches across Lebanon</p>
          <button className="btn btn-success">Book at Nearest Branch</button>
        </div>
      </div>

      {/* LOCATION CARDS */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center mb-2">All Branch Locations</h2>
          <p className="text-center text-muted mb-5">Open 7 days a week — most branches open from 08:00 to 22:00</p>

          <div className="row g-4">

            {/* Beirut Airport */}
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <img 
                  src="https://www.beirutairport.gov.lb/images/home_bg/4.jpg" 
                  className="card-img-top" 
                  style={{height: "180px", objectFit: "cover"}} 
                  alt="Beirut Airport" 
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">Beirut Airport</h5>
                    <span className="badge bg-success">24/7 Open</span>
                  </div>
                  <p className="text-muted small mb-2"><i className="bi bi-geo-alt me-1"></i>Rafic Hariri International Airport, Terminal 1, Ground Floor, Beirut</p>
                  <p className="text-muted small mb-2"><i className="bi bi-telephone me-1"></i>+961 1 628 000</p>
                  <p className="text-muted small mb-3"><i className="bi bi-clock me-1"></i>Open 24 hours, 7 days a week</p>
                  <div className="d-flex gap-2">
                    <button className="btn btn-success btn-sm flex-fill">Book Here</button>
                    <button className="btn btn-outline-secondary btn-sm flex-fill">Get Directions</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Hamra Beirut */}
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Hamra%2C_Beirut_%288254784822%29.jpg" 
                  className="card-img-top" 
                  style={{height: "180px", objectFit: "cover"}} 
                  alt="Hamra Beirut" 
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">Hamra, Beirut</h5>
                    <span className="badge bg-success">Open Today</span>
                  </div>
                  <p className="text-muted small mb-2"><i className="bi bi-geo-alt me-1"></i>142 Hamra Street, Near Starbucks, Beirut</p>
                  <p className="text-muted small mb-2"><i className="bi bi-telephone me-1"></i>+961 1 345 678</p>
                  <p className="text-muted small mb-3"><i className="bi bi-clock me-1"></i>Mon–Sun: 08:00 – 22:00</p>
                  <div className="d-flex gap-2">
                    <button className="btn btn-success btn-sm flex-fill">Book Here</button>
                    <button className="btn btn-outline-secondary btn-sm flex-fill">Get Directions</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Downtown Beirut */}
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <img 
                  src="https://i0.wp.com/beirutreport.com/wp-content/uploads/2013/03/Rebuilt_orientalist_architecture.jpg?ssl=1" 
                  className="card-img-top" 
                  style={{height: "180px", objectFit: "cover"}} 
                  alt="Downtown Beirut" 
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">Downtown Beirut</h5>
                    <span className="badge bg-success">Open Today</span>
                  </div>
                  <p className="text-muted small mb-2"><i className="bi bi-geo-alt me-1"></i>Martyrs' Square, Solidere District, Beirut</p>
                  <p className="text-muted small mb-2"><i className="bi bi-telephone me-1"></i>+961 1 456 789</p>
                  <p className="text-muted small mb-3"><i className="bi bi-clock me-1"></i>Mon–Sun: 09:00 – 21:00</p>
                  <div className="d-flex gap-2">
                    <button className="btn btn-success btn-sm flex-fill">Book Here</button>
                    <button className="btn btn-outline-secondary btn-sm flex-fill">Get Directions</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Jounieh */}
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <img 
                  src="https://guide.moovtoo.com/storage/venues/coverImages/LB/jounieh-souk-193242023-03-30-16-25-12.webp" 
                  className="card-img-top" 
                  style={{height: "180px", objectFit: "cover"}} 
                  alt="Jounieh Lebanon" 
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">Jounieh</h5>
                    <span className="badge bg-success">Open Today</span>
                  </div>
                  <p className="text-muted small mb-2"><i className="bi bi-geo-alt me-1"></i>Casino Road, Jounieh, Keserwan District</p>
                  <p className="text-muted small mb-2"><i className="bi bi-telephone me-1"></i>+961 9 567 890</p>
                  <p className="text-muted small mb-3"><i className="bi bi-clock me-1"></i>Mon–Sun: 08:00 – 20:00</p>
                  <div className="d-flex gap-2">
                    <button className="btn btn-success btn-sm flex-fill">Book Here</button>
                    <button className="btn btn-outline-secondary btn-sm flex-fill">Get Directions</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tripoli */}
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <img 
                  src="https://www.aljazeera.com/wp-content/uploads/2025/05/AFP__20250510__468D33V__v1__HighRes__LibyaDailyLife-1747099827.jpg?resize=1920%2C1440" 
                  className="card-img-top" 
                  style={{height: "180px", objectFit: "cover"}} 
                  alt="Tripoli Lebanon" 
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">Tripoli</h5>
                    <span className="badge bg-success">Open Today</span>
                  </div>
                  <p className="text-muted small mb-2"><i className="bi bi-geo-alt me-1"></i>Al Mina Road, Near the Port, Tripoli, North Lebanon</p>
                  <p className="text-muted small mb-2"><i className="bi bi-telephone me-1"></i>+961 6 678 901</p>
                  <p className="text-muted small mb-3"><i className="bi bi-clock me-1"></i>Mon–Sat: 08:00 – 20:00 | Sun: 10:00 – 18:00</p>
                  <div className="d-flex gap-2">
                    <button className="btn btn-success btn-sm flex-fill">Book Here</button>
                    <button className="btn btn-outline-secondary btn-sm flex-fill">Get Directions</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Zahle */}
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <img 
                  src="https://thumbs.dreamstime.com/b/zahle-bekaa-valley-lebanon-23028260.jpg" 
                  className="card-img-top" 
                  style={{height: "180px", objectFit: "cover"}} 
                  alt="Bekaa Valley Zahle" 
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">Zahle, Bekaa Valley</h5>
                    <span className="badge bg-success">Open Today</span>
                  </div>
                  <p className="text-muted small mb-2"><i className="bi bi-geo-alt me-1"></i>Main Street, Zahle, Bekaa Governorate</p>
                  <p className="text-muted small mb-2"><i className="bi bi-telephone me-1"></i>+961 8 789 012</p>
                  <p className="text-muted small mb-3"><i className="bi bi-clock me-1"></i>Mon–Sat: 09:00 – 19:00 | Sun: 10:00 – 17:00</p>
                  <div className="d-flex gap-2">
                    <button className="btn btn-success btn-sm flex-fill">Book Here</button>
                    <button className="btn btn-outline-secondary btn-sm flex-fill">Get Directions</button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* COVERAGE HIGHLIGHT */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <h2 className="fw-bold">We Deliver Across All of Lebanon</h2>
              <p className="text-secondary mt-3">Can't make it to a branch? No problem. CedarDrive offers free delivery within Beirut and charged delivery to all other Lebanese regions.</p>
              <ul className="list-group list-group-flush mt-3">
                <li className="list-group-item bg-transparent text-white border-secondary"><i className="bi bi-check-circle-fill text-success me-2"></i>Greater Beirut – <strong className="text-success">Free Delivery</strong></li>
                <li className="list-group-item bg-transparent text-white border-secondary"><i className="bi bi-check-circle-fill text-success me-2"></i>Metn & Keserwan – $10</li>
                <li className="list-group-item bg-transparent text-white border-secondary"><i className="bi bi-check-circle-fill text-success me-2"></i>North Lebanon (Tripoli, Byblos) – $20</li>
                <li className="list-group-item bg-transparent text-white border-secondary"><i className="bi bi-check-circle-fill text-success me-2"></i>Bekaa Valley (Zahle, Baalbek) – $25</li>
                <li className="list-group-item bg-transparent text-white border-secondary"><i className="bi bi-check-circle-fill text-success me-2"></i>South Lebanon (Sidon, Tyre) – $25</li>
                <li className="list-group-item bg-transparent text-white border-secondary"><i className="bi bi-check-circle-fill text-success me-2"></i>Mount Lebanon (Chouf, Aley) – $15</li>
              </ul>
              <button className="btn btn-success mt-4 px-4">Book with Delivery</button>
            </div>
            <div className="col-lg-6">
              <img 
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&q=80" 
                className="img-fluid rounded-4 shadow" 
                alt="Car delivery Lebanon" 
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Locations;
