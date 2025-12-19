import { Link, useLocation } from 'react-router-dom';
import '../styles/Header.css';

function Header() {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>METROPOLITAN</h1>
          <p className="tagline">BUSINESS HOTEL</p>
        </Link>

        <nav className="nav">
          <Link
            to="/"
            className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
          >
            Home
          </Link>
          <Link
            to="/rooms"
            className={location.pathname === '/rooms' ? 'nav-link active' : 'nav-link'}
          >
            Rooms
          </Link>
          <Link
            to="/contact"
            className={location.pathname === '/contact' ? 'nav-link active' : 'nav-link'}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
