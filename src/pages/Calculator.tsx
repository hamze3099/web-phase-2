import React, { useState } from 'react';

const Calculator: React.FC = () => {
  const [formData, setFormData] = useState({
    carCategory: 'economy',
    pickupLocation: 'beirut',
    rentalDays: 1,
    additionalDriver: false,
    gps: false,
    childSeat: false,
    insurance: false,
    paymentMethod: 'usd',
    discountCode: ''
  });

  const [showResults, setShowResults] = useState(false);

  const carRates = {
    economy: { daily: 35, weekly: 180, monthly: 650, name: 'Economy Cars' },
    compact: { daily: 45, weekly: 240, monthly: 900, name: 'Compact / Sedan' },
    suv: { daily: 65, weekly: 330, monthly: 1200, name: 'SUV / 4x4' },
    luxury: { daily: 120, weekly: 600, monthly: 2200, name: 'Luxury' },
    van: { daily: 95, weekly: 480, monthly: 1800, name: 'Vans (7-12 pax)' }
  };

  const airportFees = {
    beirut: 0,
    airport: 10,
    jounieh: 0,
    tripoli: 0,
    zahle: 0
  };

  const addOns = {
    additionalDriver: { daily: 10, name: 'Additional Driver' },
    gps: { daily: 5, name: 'GPS Navigation' },
    childSeat: { daily: 8, name: 'Child Safety Seat' },
    insurance: { daily: 15, name: 'Full Insurance Coverage' }
  };

  const calculateTotal = () => {
    const carRate = carRates[formData.carCategory as keyof typeof carRates];
    let baseRate = 0;

    if (formData.rentalDays >= 30) {
      baseRate = carRate.monthly * (formData.rentalDays / 30);
    } else if (formData.rentalDays >= 7) {
      baseRate = carRate.weekly * (formData.rentalDays / 7);
    } else {
      baseRate = carRate.daily * formData.rentalDays;
    }

    let addOnTotal = 0;
    if (formData.additionalDriver) addOnTotal += addOns.additionalDriver.daily * formData.rentalDays;
    if (formData.gps) addOnTotal += addOns.gps.daily * formData.rentalDays;
    if (formData.childSeat) addOnTotal += addOns.childSeat.daily * formData.rentalDays;
    if (formData.insurance) addOnTotal += addOns.insurance.daily * formData.rentalDays;

    const airportFee = airportFees[formData.pickupLocation as keyof typeof airportFees];
    let total = baseRate + addOnTotal + airportFee;

    // Apply discount (placeholder for 10% discount)
    if (formData.discountCode.toLowerCase() === 'cedar10') {
      total *= 0.9;
    }

    return {
      baseRate,
      addOnTotal,
      airportFee,
      total
    };
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(true);
  };

  const results = calculateTotal();

  return (
    <>
      {/* PAGE HEADER */}
      <div className="bg-dark text-white py-5">
        <div className="container text-center py-3">
          <h1 className="display-5 fw-bold">Rental Calculator</h1>
          <p className="lead text-secondary">Get instant pricing for your CedarDrive rental</p>
        </div>
      </div>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {/* CALCULATOR FORM */}
            <div className="col-lg-8">
              <div className="card border-0 shadow p-4 p-md-5">
                <h4 className="fw-bold mb-4"><i className="bi bi-calculator text-success me-2"></i>Calculate Your Rental Cost</h4>
                
                <form onSubmit={handleCalculate}>
                  <div className="row g-3">
                    {/* Car Category */}
                    <div className="col-12">
                      <label className="form-label fw-semibold">Car Category</label>
                      <select 
                        className="form-select" 
                        name="carCategory" 
                        value={formData.carCategory}
                        onChange={handleInputChange}
                      >
                        <option value="economy">Economy Cars - $35/day</option>
                        <option value="compact">Compact / Sedan - $45/day</option>
                        <option value="suv">SUV / 4x4 - $65/day</option>
                        <option value="luxury">Luxury - $120/day</option>
                        <option value="van">Vans (7-12 pax) - $95/day</option>
                      </select>
                    </div>

                    {/* Pickup Location */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Pickup Location</label>
                      <select 
                        className="form-select" 
                        name="pickupLocation" 
                        value={formData.pickupLocation}
                        onChange={handleInputChange}
                      >
                        <option value="beirut">Beirut - Downtown</option>
                        <option value="airport">Beirut - Airport (+$10)</option>
                        <option value="jounieh">Jounieh</option>
                        <option value="tripoli">Tripoli</option>
                        <option value="zahle">Zahle</option>
                      </select>
                    </div>

                    {/* Rental Days */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Rental Duration</label>
                      <div className="input-group">
                        <input 
                          type="number" 
                          className="form-control" 
                          name="rentalDays" 
                          min="1" 
                          max="365"
                          value={formData.rentalDays}
                          onChange={handleInputChange}
                        />
                        <span className="input-group-text">Days</span>
                      </div>
                    </div>

                    {/* Add-ons */}
                    <div className="col-12">
                      <h6 className="fw-semibold mt-4 mb-3">Add-ons & Extras</h6>
                      <div className="row g-2">
                        <div className="col-md-6">
                          <div className="form-check border rounded p-3">
                            <input 
                              className="form-check-input" 
                              type="checkbox" 
                              id="additionalDriver"
                              name="additionalDriver"
                              checked={formData.additionalDriver}
                              onChange={handleInputChange}
                            />
                            <label className="form-check-label fw-semibold" htmlFor="additionalDriver">
                              Additional Driver - $10/day
                            </label>
                          </div>
                        </div>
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
                            <label className="form-check-label fw-semibold" htmlFor="gps">
                              GPS Navigation - $5/day
                            </label>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-check border rounded p-3">
                            <input 
                              className="form-check-input" 
                              type="checkbox" 
                              id="childSeat"
                              name="childSeat"
                              checked={formData.childSeat}
                              onChange={handleInputChange}
                            />
                            <label className="form-check-label fw-semibold" htmlFor="childSeat">
                              Child Safety Seat - $8/day
                            </label>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-check border rounded p-3">
                            <input 
                              className="form-check-input" 
                              type="checkbox" 
                              id="insurance"
                              name="insurance"
                              checked={formData.insurance}
                              onChange={handleInputChange}
                            />
                            <label className="form-check-label fw-semibold" htmlFor="insurance">
                              Full Insurance - $15/day
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Payment Method</label>
                      <select 
                        className="form-select" 
                        name="paymentMethod" 
                        value={formData.paymentMethod}
                        onChange={handleInputChange}
                      >
                        <option value="usd">USD Cash / Credit Card</option>
                        <option value="lbp">Lebanese Pounds (LBP)</option>
                      </select>
                    </div>

                    {/* Discount Code */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Discount Code</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        name="discountCode"
                        placeholder="Enter code (try: cedar10)"
                        value={formData.discountCode}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="col-12">
                      <button type="submit" className="btn btn-success btn-lg w-100 fw-bold">
                        <i className="bi bi-calculator me-2"></i>Calculate Total
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* RESULTS SIDEBAR */}
            <div className="col-lg-4">
              {showResults && (
                <div className="card border-0 shadow p-4" style={{position: 'sticky', top: '80px', zIndex: 10}}>
                  <h5 className="fw-bold mb-3"><i className="bi bi-receipt text-success me-2"></i>Price Breakdown</h5>
                  
                  <div className="mb-3">
                    <h6 className="text-muted small">Vehicle</h6>
                    <p className="fw-bold mb-1">{carRates[formData.carCategory as keyof typeof carRates].name}</p>
                    <p className="text-muted small">{formData.rentalDays} days × ${carRates[formData.carCategory as keyof typeof carRates].daily}/day</p>
                  </div>

                  <hr />

                  <div className="mb-3">
                    <h6 className="text-muted small">Base Rate</h6>
                    <p className="fw-bold mb-0">${results.baseRate.toFixed(2)}</p>
                  </div>

                  {(formData.additionalDriver || formData.gps || formData.childSeat || formData.insurance) && (
                    <>
                      <div className="mb-3">
                        <h6 className="text-muted small">Add-ons</h6>
                        {formData.additionalDriver && (
                          <p className="small mb-1">Additional Driver: ${addOns.additionalDriver.daily * formData.rentalDays}</p>
                        )}
                        {formData.gps && (
                          <p className="small mb-1">GPS Navigation: ${addOns.gps.daily * formData.rentalDays}</p>
                        )}
                        {formData.childSeat && (
                          <p className="small mb-1">Child Safety Seat: ${addOns.childSeat.daily * formData.rentalDays}</p>
                        )}
                        {formData.insurance && (
                          <p className="small mb-1">Full Insurance: ${addOns.insurance.daily * formData.rentalDays}</p>
                        )}
                        <p className="fw-bold mb-0">${results.addOnTotal.toFixed(2)}</p>
                      </div>
                    </>
                  )}

                  {airportFees[formData.pickupLocation as keyof typeof airportFees] > 0 && (
                    <div className="mb-3">
                      <h6 className="text-muted small">Airport Fee</h6>
                      <p className="fw-bold mb-0">${results.airportFee.toFixed(2)}</p>
                    </div>
                  )}

                  {formData.discountCode.toLowerCase() === 'cedar10' && (
                    <div className="mb-3">
                      <h6 className="text-muted small">Discount Applied</h6>
                      <p className="text-success fw-bold mb-0">-10% (CEDAR10)</p>
                    </div>
                  )}

                  <hr />

                  <div className="mb-3">
                    <h5 className="fw-bold text-success">Total Amount</h5>
                    <h3 className="fw-bold text-success mb-0">${results.total.toFixed(2)}</h3>
                  </div>

                  <button className="btn btn-success btn-lg w-100 fw-bold">
                    <i className="bi bi-calendar-check me-2"></i>Book Now
                  </button>
                </div>
              )}

              {!showResults && (
                <div className="card border-0 shadow p-4">
                  <h5 className="fw-bold mb-3"><i className="bi bi-info-circle text-success me-2"></i>How It Works</h5>
                  <ol className="small">
                    <li className="mb-2">Select your preferred car category</li>
                    <li className="mb-2">Choose pickup location and duration</li>
                    <li className="mb-2">Add any extra services you need</li>
                    <li className="mb-2">Apply discount codes if available</li>
                    <li className="mb-2">Get instant pricing breakdown</li>
                    <li>Proceed to booking with confidence</li>
                  </ol>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Calculator;
