import { useState } from 'react';
import '../styles/Rooms.css';

function Rooms() {
  const [rooms] = useState([
    {
      id: 1,
      name: 'Executive Suite',
      price: 180,
      description: 'A spacious suite designed for business executives.',
      size: '45m²',
      capacity: 2,
      image_url: 'https://via.placeholder.com/600x400',
      amenities: [
        'Free Wi-Fi',
        'King Size Bed',
        'Work Desk',
        'Mini Bar',
        'Air Conditioning'
      ]
    },
    {
      id: 2,
      name: 'Deluxe Room',
      price: 120,
      description: 'Modern and comfortable room for a productive stay.',
      size: '32m²',
      capacity: 2,
      image_url: 'https://via.placeholder.com/600x400',
      amenities: [
        'Free Wi-Fi',
        'Queen Size Bed',
        'Smart TV',
        'Room Service'
      ]
    },
    {
      id: 3,
      name: 'Standard Room',
      price: 90,
      description: 'Comfortable room with essential amenities.',
      size: '28m²',
      capacity: 1,
      image_url: 'https://via.placeholder.com/600x400',
      amenities: [
        'Free Wi-Fi',
        'Single Bed',
        'Work Desk'
      ]
    }
  ]);

  return (
    <div className="rooms-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Our Rooms</h1>
          <p className="page-subtitle">
            Choose from our selection of thoughtfully designed rooms and suites,
            each crafted to meet the needs of today's business professional.
          </p>
        </div>
      </section>

      <section className="rooms-section">
        <div className="container">
          <div className="rooms-list">
            {rooms.map((room) => (
              <div key={room.id} className="room-card-full">
                <div className="room-image-container">
                  <img
                    src={room.image_url}
                    alt={room.name}
                    className="room-image-large"
                  />
                </div>

                <div className="room-content">
                  <div className="room-header">
                    <h2 className="room-title">{room.name}</h2>
                    <div className="room-price-tag">
                      <span className="price-amount">${room.price}</span>
                      <span className="price-period">per night</span>
                    </div>
                  </div>

                  <p className="room-description">{room.description}</p>

                  <div className="room-specs">
                    <div className="spec">
                      <span className="spec-label">Size:</span>
                      <span className="spec-value">{room.size}</span>
                    </div>
                    <div className="spec">
                      <span className="spec-label">Capacity:</span>
                      <span className="spec-value">
                        {room.capacity} Guests
                      </span>
                    </div>
                  </div>

                  <div className="room-amenities-list">
                    <h4 className="amenities-title">Room Amenities</h4>
                    <ul className="amenities">
                      {room.amenities.map((amenity, index) => (
                        <li key={index} className="amenity-item">
                          <span className="check-icon">✓</span>
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="btn-book">Book Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Rooms;
