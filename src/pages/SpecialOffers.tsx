import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SpecialOffers: React.FC = () => {
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);

  const offers = [
    {
      id: 'summer2026',
      title: 'Summer Road Trip Special',
      discount: '25% OFF',
      category: 'Seasonal',
      validUntil: 'September 30, 2026',
      description: 'Perfect for exploring Lebanon\'s beautiful coastline and mountains',
      features: [
        '25% discount on weekly rentals',
        'Free GPS navigation included',
        'Free additional driver',
        'Valid for SUV and Economy cars'
      ],
      image: 'https://images.unsplash.com/photo-1542362567-b07e5e58a31a?w=600&q=80',
      code: 'SUMMER2026',
      popular: true
    },
    {
      id: 'weekend',
      title: 'Weekend Getaway',
      discount: '30% OFF',
      category: 'Weekend',
      validUntil: 'December 31, 2026',
      description: 'Escape for the weekend with our special Friday-Sunday rates',
      features: [
        '30% off 2-3 day rentals',
        'Free child safety seat',
        'Reduced airport fees',
        'Late return option (until 22:00)'
      ],
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
      code: 'WEEKEND30'
    },
    {
      id: 'monthly',
      title: 'Monthly Freedom',
      discount: '40% OFF',
      category: 'Long-term',
      validUntil: 'Ongoing',
      description: 'Extended rentals at unbeatable prices',
      features: [
        '40% off monthly rates',
        'Free insurance coverage',
        '24/7 roadside assistance',
        'Vehicle swap option available'
      ],
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a76893?w=600&q=80',
      code: 'MONTHLY40'
    },
    {
      id: 'student',
      title: 'Student Drive',
      discount: '15% OFF',
      category: 'Student',
      validUntil: 'June 30, 2026',
      description: 'Special rates for students with valid ID',
      features: [
        '15% discount for students',
        'Low security deposit',
        'Flexible payment options',
        'Valid for Economy cars only'
      ],
      image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80',
      code: 'STUDENT15'
    },
    {
      id: 'corporate',
      title: 'Corporate Partnership',
      discount: '20% OFF',
      category: 'Business',
      validUntil: 'Ongoing',
      description: 'Exclusive rates for businesses and organizations',
      features: [
        '20% corporate discount',
        'Monthly billing available',
        'Dedicated account manager',
        'Priority vehicle availability'
      ],
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8d67d?w=600&q=80',
      code: 'CORP2026'
    },
    {
      id: 'earlybird',
      title: 'Early Bird Special',
      discount: '20% OFF',
      category: 'Advance Booking',
      validUntil: 'Ongoing',
      description: 'Book 30 days in advance and save big',
      features: [
        '20% off advance bookings',
        'Free upgrade when available',
        'Flexible cancellation policy',
        'Priority customer support'
      ],
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80',
      code: 'EARLY20'
    }
  ];

  const handleOfferSelect = (offerId: string) => {
    setSelectedOffer(offerId === selectedOffer ? null : offerId);
  };

  return (
    <>
      {/* PAGE HEADER */}
      <div className="bg-dark text-white py-5">
        <div className="container text-center py-3">
          <h1 className="display-5 fw-bold">Special Offers</h1>
          <p className="lead text-secondary">Exclusive deals and discounts for your CedarDrive experience</p>
        </div>
      </div>

      {/* PROMO BANNER */}
      <div className="bg-success text-white py-3">
        <div className="container text-center">
          <p className="mb-0 fw-bold">
            <i className="bi bi-gift me-2"></i>
            Limited Time Offer: Use code <span className="bg-white text-success px-2 py-1 rounded">CEDAR10</span> for extra 10% OFF any booking!
          </p>
        </div>
      </div>

      {/* FILTERS */}
      <section className="py-4 bg-light">
        <div className="container">
          <div className="d-flex flex-wrap gap-2 justify-content-center">
            <button className="btn btn-outline-success btn-sm">All Offers</button>
            <button className="btn btn-outline-secondary btn-sm">Seasonal</button>
            <button className="btn btn-outline-secondary btn-sm">Weekend</button>
            <button className="btn btn-outline-secondary btn-sm">Long-term</button>
            <button className="btn btn-outline-secondary btn-sm">Student</button>
            <button className="btn btn-outline-secondary btn-sm">Business</button>
          </div>
        </div>
      </section>

      {/* OFFERS GRID */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {offers.map((offer) => (
              <div key={offer.id} className="col-lg-4 col-md-6">
                <div className={`card border-0 shadow h-100 ${selectedOffer === offer.id ? 'border-success border-2' : ''}`}>
                  {offer.popular && (
                    <div className="position-absolute top-0 start-0 w-100">
                      <span className="badge bg-danger w-100 rounded-top-0">POPULAR</span>
                    </div>
                  )}
                  <img 
                    src={offer.image} 
                    className="card-img-top" 
                    style={{height: "200px", objectFit: "cover"}} 
                    alt={offer.title} 
                  />
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title fw-bold">{offer.title}</h5>
                      <span className="badge bg-success fs-6">{offer.discount}</span>
                    </div>
                    <p className="text-muted small mb-2">
                      <i className="bi bi-tag me-1"></i>{offer.category}
                      <span className="mx-2">•</span>
                      <i className="bi bi-calendar me-1"></i>Valid until {offer.validUntil}
                    </p>
                    <p className="card-text">{offer.description}</p>
                    
                    <ul className="small mb-3">
                      {offer.features.map((feature, index) => (
                        <li key={index} className="mb-1">
                          <i className="bi bi-check-circle-fill text-success me-2"></i>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="d-grid gap-2">
                      <button 
                        className="btn btn-outline-success"
                        onClick={() => handleOfferSelect(offer.id)}
                      >
                        <i className="bi bi-eye me-2"></i>View Details
                      </button>
                      <button className="btn btn-success">
                        <i className="bi bi-calendar-check me-2"></i>Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED OFFER DETAILS */}
      {selectedOffer && (
        <section className="py-5 bg-light">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="card border-0 shadow p-4">
                  <div className="text-center mb-4">
                    <h3 className="fw-bold text-success">
                      {offers.find(o => o.id === selectedOffer)?.title}
                    </h3>
                    <p className="text-muted">Use this code to claim your offer</p>
                  </div>
                  
                  <div className="text-center mb-4">
                    <div className="d-inline-block bg-success text-white p-3 rounded">
                      <p className="small mb-1">Promo Code</p>
                      <h4 className="fw-bold mb-0">
                        {offers.find(o => o.id === selectedOffer)?.code}
                      </h4>
                    </div>
                  </div>

                  <div className="alert alert-info">
                    <h6 className="fw-bold mb-2">How to use this offer:</h6>
                    <ol className="mb-0 small">
                      <li>Copy promo code above</li>
                      <li>Proceed to booking page</li>
                      <li>Enter code in discount field</li>
                      <li>Your discount will be applied automatically</li>
                    </ol>
                  </div>

                  <div className="d-grid gap-2 d-md-flex">
                    <button className="btn btn-outline-secondary">
                      <i className="bi bi-share me-2"></i>Share Offer
                    </button>
                    <Link to="/calculator" className="btn btn-success">
                      <i className="bi bi-calculator me-2"></i>Calculate Price
                    </Link>
                    <Link to="/booking" className="btn btn-success">
                      <i className="bi bi-calendar-check me-2"></i>Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TERMS SECTION */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h4 className="fw-bold mb-3">Terms & Conditions</h4>
              <p className="small mb-3">
                All special offers are subject to availability and cannot be combined with other promotions. 
                Discounts apply to base rental rates only. Valid driver\'s license and credit card required. 
                Additional terms may apply for specific offers.
              </p>
              <p className="small mb-4">
                CedarDrive reserves right to modify or terminate any promotion without prior notice. 
                For complete terms and conditions, please contact our customer service team.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Link to="/contact" className="btn btn-outline-light btn-sm">
                  <i className="bi bi-telephone me-2"></i>Contact Support
                </Link>
                <Link to="/contact" className="btn btn-outline-light btn-sm">
                  <i className="bi bi-question-circle me-2"></i>View FAQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SpecialOffers;
