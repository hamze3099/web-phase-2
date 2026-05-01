import React, { useState } from 'react';

const Booking: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    nationality: 'Lebanese',
    idNumber: '',
    pickupLocation: 'Beirut – Rafic Hariri Airport (BEY)',
    dropoffLocation: 'Same as Pick-Up',
    pickupDateTime: '2026-06-01T09:00',
    returnDateTime: '2026-06-07T18:00',
    carCategory: 'SUV / 4x4 – from $55/day',
    gps: true,
    childSeat: false,
    additionalDriver: false,
    homeDelivery: true,
    paymentMethod: 'usd',
    specialRequests: '',
    terms: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checkbox = e.target as HTMLInputElement;
      setFormData(prev => ({
        ...prev,
        [name]: checkbox.checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.terms) {
      alert('Please accept the terms and conditions');
      return;
    }
    console.log('Booking submitted:', formData);
    alert('Booking submitted successfully! We will contact you soon.');
  };

  return (
    <>
      {/* PAGE HEADER */}
      <div className="bg-dark text-white py-5">
        <div className="container text-center py-3">
          <h1 className="display-5 fw-bold">Reserve Your Car</h1>
          <p className="lead text-secondary">Fast, easy, and secure booking in under 3 minutes</p>
        </div>
      </div>

      {/* PROGRESS STEPS */}
      <section className="bg-white py-3 shadow-sm">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="d-flex justify-content-between align-items-center position-relative">
                <div className="text-center flex-fill">
                  <div className="btn btn-success rounded-circle d-inline-flex align-items-center justify-content-center fw-bold" style={{width: "40px", height: "40px"}}>1</div>
                  <div className="small fw-semibold mt-1">Your Details</div>
                </div>
                <div className="flex-fill border-top border-2 border-success"></div>
                <div className="text-center flex-fill">
                  <div className="btn btn-outline-secondary rounded-circle d-inline-flex align-items-center justify-content-center" style={{width: "40px", height: "40px"}}>2</div>
                  <div className="small text-muted mt-1">Choose Car</div>
                </div>
                <div className="flex-fill border-top border-2"></div>
                <div className="text-center flex-fill">
                  <div className="btn btn-outline-secondary rounded-circle d-inline-flex align-items-center justify-content-center" style={{width: "40px", height: "40px"}}>3</div>
                  <div className="small text-muted mt-1">Confirm & Pay</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {/* FORM */}
            <div className="col-lg-8">
              <div className="card border-0 shadow p-4">
                <h4 className="fw-bold mb-4"><i className="bi bi-person-fill text-success me-2"></i>Your Booking Details</h4>

                <form onSubmit={handleSubmit}>
                  <h6 className="text-muted text-uppercase small fw-bold mb-3">Personal Information</h6>
                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">First Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="e.g. Rami" 
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Last Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="e.g. Khoury" 
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Lebanese Phone Number</label>
                      <div className="input-group">
                        <span className="input-group-text">+961</span>
                        <input 
                          type="tel" 
                          className="form-control" 
                          placeholder="70 123 456" 
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Email Address</label>
                      <input 
                        type="email" 
                        className="form-control" 
                        placeholder="rami@example.com" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Nationality</label>
                      <select 
                        className="form-select"
                        name="nationality"
                        value={formData.nationality}
                        onChange={handleInputChange}
                      >
                        <option>Lebanese</option>
                        <option>Saudi Arabian</option>
                        <option>Emirati</option>
                        <option>French</option>
                        <option>American</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">ID / Passport Number</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Lebanese ID or Passport" 
                        name="idNumber"
                        value={formData.idNumber}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <h6 className="text-muted text-uppercase small fw-bold mb-3">Rental Details</h6>
                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Pick-Up Location</label>
                      <select 
                        className="form-select"
                        name="pickupLocation"
                        value={formData.pickupLocation}
                        onChange={handleInputChange}
                      >
                        <option>Beirut – Rafic Hariri Airport (BEY)</option>
                        <option>Beirut – Downtown (Solidere)</option>
                        <option>Beirut – Hamra</option>
                        <option>Jounieh – Highway</option>
                        <option>Tripoli – City Center</option>
                        <option>Sidon (Saida)</option>
                        <option>Zahle – Bekaa Valley</option>
                        <option>Tyre (Sour)</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Drop-Off Location</label>
                      <select 
                        className="form-select"
                        name="dropoffLocation"
                        value={formData.dropoffLocation}
                        onChange={handleInputChange}
                      >
                        <option>Same as Pick-Up</option>
                        <option>Beirut – Rafic Hariri Airport (BEY)</option>
                        <option>Beirut – Downtown (Solidere)</option>
                        <option>Beirut – Hamra</option>
                        <option>Jounieh – Highway</option>
                        <option>Tripoli – City Center</option>
                        <option>Sidon (Saida)</option>
                        <option>Zahle – Bekaa Valley</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Pick-Up Date & Time</label>
                      <input 
                        type="datetime-local" 
                        className="form-control" 
                        name="pickupDateTime"
                        value={formData.pickupDateTime}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Return Date & Time</label>
                      <input 
                        type="datetime-local" 
                        className="form-control" 
                        name="returnDateTime"
                        value={formData.returnDateTime}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Car Category</label>
                      <select 
                        className="form-select"
                        name="carCategory"
                        value={formData.carCategory}
                        onChange={handleInputChange}
                      >
                        <option>Economy – from $30/day</option>
                        <option>Compact Sedan – from $40/day</option>
                        <option>SUV / 4x4 – from $55/day</option>
                        <option>Luxury – from $100/day</option>
                        <option>Van (7–12 pax) – from $80/day</option>
                      </select>
                    </div>
                  </div>

                  <h6 className="text-muted text-uppercase small fw-bold mb-3">Add-Ons & Extras</h6>
                  <div className="row g-2 mb-4">
                    <div className="col-md-6">
                      <div className="form-check border rounded p-3">
                        <input 
                          className="form-check-input" 
                          type="checkbox" 
                          id="gps" 
                          name="gps"
                          checked={formData.gps}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label fw-semibold" htmlFor="gps">GPS Navigation – $5/day</label>
                        <div className="text-muted small">Lebanese maps pre-loaded</div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-check border rounded p-3">
                        <input 
                          className="form-check-input" 
                          type="checkbox" 
                          id="child" 
                          name="childSeat"
                          checked={formData.childSeat}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label fw-semibold" htmlFor="child">Child Safety Seat – $8/day</label>
                        <div className="text-muted small">Certified infant/toddler seat</div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-check border rounded p-3">
                        <input 
                          className="form-check-input" 
                          type="checkbox" 
                          id="driver" 
                          name="additionalDriver"
                          checked={formData.additionalDriver}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label fw-semibold" htmlFor="driver">Additional Driver – $10/day</label>
                        <div className="text-muted small">Add a second authorised driver</div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-check border rounded p-3">
                        <input 
                          className="form-check-input" 
                          type="checkbox" 
                          id="delivery" 
                          name="homeDelivery"
                          checked={formData.homeDelivery}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label fw-semibold" htmlFor="delivery">Home Delivery (Beirut) – $15</label>
                        <div className="text-muted small">We bring the car to your address</div>
                      </div>
                    </div>
                  </div>

                  <h6 className="text-muted text-uppercase small fw-bold mb-3">Payment Method</h6>
                  <div className="row g-2 mb-4">
                    <div className="col-md-4">
                      <div className="form-check border rounded p-3">
                        <input 
                          className="form-check-input" 
                          type="radio" 
                          name="paymentMethod" 
                          id="usd" 
                          value="usd"
                          checked={formData.paymentMethod === 'usd'}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label fw-semibold" htmlFor="usd"><i className="bi bi-cash me-1 text-success"></i>USD Cash</label>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-check border rounded p-3">
                        <input 
                          className="form-check-input" 
                          type="radio" 
                          name="paymentMethod" 
                          id="card" 
                          value="card"
                          checked={formData.paymentMethod === 'card'}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label fw-semibold" htmlFor="card"><i className="bi bi-credit-card me-1 text-primary"></i>Credit Card</label>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-check border rounded p-3">
                        <input 
                          className="form-check-input" 
                          type="radio" 
                          name="paymentMethod" 
                          id="lbp" 
                          value="lbp"
                          checked={formData.paymentMethod === 'lbp'}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label fw-semibold" htmlFor="lbp"><i className="bi bi-currency-exchange me-1 text-warning"></i>Lebanese LBP</label>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Special Requests / Notes</label>
                    <textarea 
                      className="form-control" 
                      rows={3} 
                      placeholder="e.g. Please ensure the car has a full tank. Travelling to Baalbek and Tyre..."
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>

                  <div className="form-check mb-4">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      id="terms" 
                      name="terms"
                      checked={formData.terms}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="terms">
                      I agree to CedarDrive's <button type="button" className="btn btn-link text-success p-0 text-decoration-none">Terms & Conditions</button> and <button type="button" className="btn btn-link text-success p-0 text-decoration-none">Rental Policy 2026</button>
                    </label>
                  </div>

                  <button type="submit" className="btn btn-success btn-lg w-100 fw-bold py-3">
                    <i className="bi bi-check-circle me-2"></i>Confirm Booking
                  </button>
                </form>
              </div>
            </div>

            {/* SUMMARY SIDEBAR */}
            <div className="col-lg-4">
              <div className="card border-0 shadow p-4 mb-4">
                <h5 className="fw-bold mb-3"><i className="bi bi-receipt text-success me-2"></i>Booking Summary</h5>
                <img 
                  src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&q=80" 
                  className="img-fluid rounded mb-3" 
                  alt="Toyota RAV4" 
                />
                <h6 className="fw-bold">Toyota RAV4 2026 – SUV</h6>
                <ul className="list-unstyled small text-muted mt-2">
                  <li><i className="bi bi-geo-alt me-2 text-success"></i>Pick-Up: {formData.pickupLocation}</li>
                  <li><i className="bi bi-geo-alt-fill me-2 text-danger"></i>Drop-Off: {formData.dropoffLocation}</li>
                  <li><i className="bi bi-calendar me-2 text-success"></i>6 Days Rental</li>
                  <li><i className="bi bi-clock me-2 text-success"></i>24/7 Support Included</li>
                </ul>
                <hr />
                <div className="d-flex justify-content-between small mb-1"><span>SUV Rate (6 days)</span><span>$390</span></div>
                {formData.gps && <div className="d-flex justify-content-between small mb-1"><span>GPS Navigation</span><span>$30</span></div>}
                {formData.homeDelivery && <div className="d-flex justify-content-between small mb-1"><span>Home Delivery</span><span>$15</span></div>}
                <div className="d-flex justify-content-between small mb-1"><span>Airport Fee</span><span>$15</span></div>
                <div className="d-flex justify-content-between small mb-1 text-success"><span>Insurance</span><span>Included</span></div>
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5"><span>Total</span><span className="text-success">$450</span></div>
                <div className="text-muted small text-end">≈ LBP 40,275,000</div>
              </div>

              <div className="card border-0 shadow p-4 bg-success text-white">
                <h6 className="fw-bold"><i className="bi bi-headset me-2"></i>Need Help?</h6>
                <p className="small mb-2">Our Beirut team is available 24/7 to assist you.</p>
                <p className="fw-bold mb-1"><i className="bi bi-telephone me-2"></i>+961 1 234 567</p>
                <p className="fw-bold mb-0"><i className="bi bi-whatsapp me-2"></i>+961 70 123 456</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Booking;
