import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  const [amenities] = useState([
    {
      id: 1,
      name: 'Free Wi-Fi',
      description: 'High-speed internet access throughout the hotel.',
      icon: 'wifi'
    },
    {
      id: 2,
      name: 'Conference Rooms',
      description: 'Fully equipped rooms for meetings and events.',
      icon: 'presentation'
    },
    {
      id: 3,
      name: 'Restaurant',
      description: 'Fine dining with international cuisine.',
      icon: 'restaurant'
    }
  ]);

  const [featuredRooms] = useState([
    {
      id: 1,
      name: 'Executive Suite',
      description: 'Spacious suite ideal for business travelers.',
      size: '45m²',
      capacity: 2,
      price: 180,
      image_url: 'https://via.placeholder.com/400x250'
    },
    {
      id: 2,
      name: 'Deluxe Room',
      description: 'Comfortable room with modern amenities.',
      size: '32m²',
      capacity: 2,
      price: 120,
      image_url: 'https://via.placeholder.com/400x250'
    }
  ]);

  const iconMap = {
    wifi: '📶',
    presentation: '📊',
    restaurant: '🍽️',
    briefcase: '💼',
    dumbbell: '🏋️',
    bus: '🚌'
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Where Business Meets Comfort</h1>
          <p className="hero-subtitle">
            Experience excellence in corporate hospitality with state-of-the-art facilities
            and personalized service tailored for the modern business traveler.
          </p>
          <Link to="/rooms" className="hero-cta">
            Explore Rooms
          </Link>
        </div>
      </section>

      <section className="about">
        <div className="container">
          <h2 className="section-title">About Metropolitan Business Hotel</h2>
          <p className="about-text">
            Strategically located in the heart of the business district, Metropolitan Business Hotel
            has been the preferred choice for corporate travelers for over two decades.
          </p>
        </div>
      </section>

      <section className="amenities">
        <div className="container">
          <h2 className="section-title">Hotel Amenities</h2>
          <div className="amenities-grid">
            {amenities.map((amenity) => (
              <div key={amenity.id} className="amenity-card">
                <div className="amenity-icon">
                  {iconMap[amenity.icon] || '✨'}
                </div>
                <h3 className="amenity-name">{amenity.name}</h3>
                <p className="amenity-description">{amenity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-rooms">
        <div className="container">
          <h2 className="section-title">Featured Accommodations</h2>
          <div className="rooms-grid">
            {featuredRooms.map((room) => (
              <div key={room.id} className="room-card">
                <img
                  src={room.image_url}
                  alt={room.name}
                  className="room-image"
                />
                <div className="room-details">
                  <h3 className="room-name">{room.name}</h3>
                  <p className="room-description">{room.description}</p>
                  <div className="room-info">
                    <span>{room.size}</span>
                    <span>{room.capacity} Guests</span>
                  </div>
                  <div className="room-footer">
                    <span className="room-price">
                      ${room.price}
                      <span className="per-night">/night</span>
                    </span>
                    <Link to="/rooms" className="btn-secondary">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="view-all">
            <Link to="/rooms" className="btn-primary">
              View All Rooms
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
