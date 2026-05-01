import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Fleet: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const cars = [
    {
      id: 1,
      name: 'Toyota Corolla',
      category: 'economy',
      price: 35,
      seats: 5,
      fuel: 'Petrol',
      transmission: 'Auto',
      ac: true,
      image: 'https://www.usnews.com/object/image/00000199-c8c4-d7cb-abdb-efe4ff790000/usnpx-2026toyotacorolla-angularfront-zd.jpg?update-time=1760009977538&size=responsive640&format=webp'
    },
    {
      id: 2,
      name: 'Kia Sportage',
      category: 'suv',
      price: 55,
      seats: 5,
      fuel: 'Diesel',
      transmission: 'Auto',
      ac: true,
      image: 'https://www.kia.com/content/dam/kia/us/en/vehicles/sportage/2026/mep/in-page-gallery/my26-sportage-ice-mep-gallery-1.jpg'
    },
    {
      id: 3,
      name: 'BMW 5 Series',
      category: 'luxury',
      price: 120,
      seats: 5,
      fuel: 'Petrol',
      transmission: 'Auto',
      ac: true,
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80'
    },
    {
      id: 4,
      name: 'Toyota RAV4',
      category: 'suv',
      price: 65,
      seats: 5,
      fuel: 'Hybrid',
      transmission: 'Auto',
      ac: true,
      image: 'https://tmna.aemassets.toyota.com/is/image/toyota/toyota/vehicles/2026/rav4/mlp/welcomemat/TYTW3293000H_mobile.png?fmt=png&fit=crop&wid=1280&hei=720'
    },
    {
      id: 5,
      name: 'Hyundai Tucson',
      category: 'suv',
      price: 58,
      seats: 5,
      fuel: 'Petrol',
      transmission: 'Auto',
      ac: true,
      image: 'https://media.ed.edmunds-media.com/hyundai/tucson/2026/oem/2026_hyundai_tucson_4dr-suv_hybrid-limited_fq_oem_1_600.jpg'
    },
    {
      id: 6,
      name: 'Mercedes Sprinter',
      category: 'van',
      price: 95,
      seats: 12,
      fuel: 'Diesel',
      transmission: 'Manual',
      ac: true,
      image: 'https://hips.hearstapps.com/hmg-prod/images/2025-mercedes-benz-sprinter-114-661d4ee3599c9.jpg?crop=0.707xw:0.707xh;0.224xw&resize=2048:*'
    }
  ];

  const filteredCars = cars.filter(car => {
    if (filter === 'all') return true;
    return car.category === filter;
  });

  return (
    <>
      {/* PAGE HEADER */}
      <div className="bg-dark text-white py-5">
        <div className="container text-center py-3">
          <h1 className="display-5 fw-bold">Our 2026 Fleet</h1>
          <p className="lead text-secondary">Choose from 150+ premium vehicles — all fully insured and maintained</p>
        </div>
      </div>

      {/* FILTER TABS */}
      <section className="bg-light py-3 border-bottom">
        <div className="container">
          <ul className="nav nav-pills justify-content-center gap-2">
            <li className="nav-item"><button 
              className={`nav-link ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >All Cars</button></li>
            <li className="nav-item"><button 
              className={`nav-link ${filter === 'economy' ? 'active' : ''}`}
              onClick={() => setFilter('economy')}
            >Economy</button></li>
            <li className="nav-item"><button 
              className={`nav-link ${filter === 'suv' ? 'active' : ''}`}
              onClick={() => setFilter('suv')}
            >SUV / 4x4</button></li>
            <li className="nav-item"><button 
              className={`nav-link ${filter === 'luxury' ? 'active' : ''}`}
              onClick={() => setFilter('luxury')}
            >Luxury</button></li>
            <li className="nav-item"><button 
              className={`nav-link ${filter === 'van' ? 'active' : ''}`}
              onClick={() => setFilter('van')}
            >Vans</button></li>
          </ul>
        </div>
      </section>

      {/* FLEET CARDS */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {filteredCars.map(car => (
              <div key={car.id} className="col-md-4">
                <div className="card shadow border-0 h-100">
                  <span className={`badge ${car.seats > 10 ? 'bg-success' : car.seats <= 3 ? 'bg-warning' : 'bg-success'} position-absolute top-0 end-0 m-2 fs-6`}>
                    {car.seats > 10 ? 'Available' : car.seats <= 3 ? 'Limited' : 'Available'}
                  </span>
                  <img 
                    src={car.image} 
                    className="card-img-top" 
                    style={{height: "200px", objectFit: "cover"}} 
                    alt={car.name} 
                  />
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <h5 className="fw-bold">{car.name} 2026</h5>
                      <span className={`badge bg-${car.category === 'economy' ? 'light' : car.category === 'suv' ? 'primary' : car.category === 'luxury' ? 'dark' : 'primary'} text-white border-0`}>
                        {car.category.charAt(0).toUpperCase() + car.category.slice(1)}
                      </span>
                    </div>
                    <div className="d-flex gap-3 text-muted small my-2">
                      <span><i className="bi bi-people-fill me-1"></i>{car.seats} Seats</span>
                      <span><i className="bi bi-fuel-pump me-1"></i>{car.fuel}</span>
                      <span><i className="bi bi-gear me-1"></i>{car.transmission}</span>
                      {car.ac && <span><i className="bi bi-snow me-1"></i>A/C</span>}
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <span className="fs-5 fw-bold text-success">${car.price}</span>
                        <span className="text-muted small">/day</span>
                      </div>
                      <Link to="/booking" className="btn btn-success btn-sm px-3">Book Now</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TABLE */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Pricing Overview – 2026 Rates</h2>
          <p className="text-center text-muted mb-4">All prices in USD. LBP equivalent available at official LL/USD rate.</p>
          <div className="table-responsive">
            <table className="table table-bordered table-striped text-center align-middle shadow-sm">
              <thead className="table-dark">
                <tr>
                  <th>Category</th>
                  <th>Daily Rate</th>
                  <th>Weekly Rate</th>
                  <th>Monthly Rate</th>
                  <th>Insurance</th>
                  <th>Airport Fee</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="fw-semibold">Economy</td>
                  <td>$30 – $40</td>
                  <td>$180 – $240</td>
                  <td>$650 – $900</td>
                  <td className="text-success">Included</td>
                  <td>$10</td>
                </tr>
                <tr>
                  <td className="fw-semibold">Compact / Sedan</td>
                  <td>$40 – $60</td>
                  <td>$240 – $360</td>
                  <td>$900 – $1,300</td>
                  <td className="text-success">Included</td>
                  <td>$10</td>
                </tr>
                <tr>
                  <td className="fw-semibold">SUV / 4x4</td>
                  <td>$55 – $80</td>
                  <td>$330 – $480</td>
                  <td>$1,200 – $1,800</td>
                  <td className="text-success">Included</td>
                  <td>$15</td>
                </tr>
                <tr>
                  <td className="fw-semibold">Luxury</td>
                  <td>$100 – $150</td>
                  <td>$600 – $900</td>
                  <td>$2,200 – $3,200</td>
                  <td className="text-success">Included</td>
                  <td>$20</td>
                </tr>
                <tr>
                  <td className="fw-semibold">Vans (7–12 pax)</td>
                  <td>$80 – $110</td>
                  <td>$480 – $660</td>
                  <td>$1,800 – $2,500</td>
                  <td className="text-success">Included</td>
                  <td>$20</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default Fleet;
