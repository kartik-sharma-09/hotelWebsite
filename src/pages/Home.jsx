import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import '../styles/Home.css';

function Home() {
  const [amenities, setAmenities] = useState([]);
  const [featuredRooms, setFeaturedRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const { data: amenitiesData } = await supabase
        .from('amenities')
        .select('*')
        .order('name');

      const { data: roomsData } = await supabase
        .from('rooms')
        .select('*')
        .eq('featured', true)
        .order('price');

      setAmenities(amenitiesData || []);
      setFeaturedRooms(roomsData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }

  const iconMap = {
    wifi: '📶',
    presentation: '📊',
    restaurant: '🍽️',
    briefcase: '💼',
    dumbbell: '🏋️',
    bus: '🚌'
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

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
          <div className="about-content">
            <h2 className="section-title">About Metropolitan Business Hotel</h2>
            <p className="about-text">
              Strategically located in the heart of the business district, Metropolitan Business Hotel
              has been the preferred choice for corporate travelers and executives for over two decades.
              Our commitment to excellence ensures that every stay is productive, comfortable, and memorable.
            </p>
            <p className="about-text">
              With 200+ rooms, dedicated conference facilities, and a team of hospitality professionals,
              we provide everything you need to conduct business seamlessly while enjoying the comforts
              of a premium hotel experience.
            </p>
          </div>
        </div>
      </section>

      <section className="amenities">
        <div className="container">
          <h2 className="section-title">Hotel Amenities</h2>
          <div className="amenities-grid">
            {amenities.map((amenity) => (
              <div key={amenity.id} className="amenity-card">
                <div className="amenity-icon">{iconMap[amenity.icon] || '✨'}</div>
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
                <img src={room.image_url} alt={room.name} className="room-image" />
                <div className="room-details">
                  <h3 className="room-name">{room.name}</h3>
                  <p className="room-description">{room.description}</p>
                  <div className="room-info">
                    <span className="room-size">{room.size}</span>
                    <span className="room-capacity">{room.capacity} Guests</span>
                  </div>
                  <div className="room-footer">
                    <span className="room-price">${room.price}<span className="per-night">/night</span></span>
                    <Link to="/rooms" className="btn-secondary">View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/rooms" className="btn-primary">View All Rooms</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
