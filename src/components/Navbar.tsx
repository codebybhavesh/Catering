import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  const isActive = (path: string) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src="/logo.png" alt="Nishant Events Logo" className="navbar-logo-img" />
        </Link>
        
        <div className="desktop-menu">
          <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
          <Link to="/packages" className={`nav-link ${isActive('/packages')}`}>Packages</Link>
          <Link to="/booking" className={`nav-link ${isActive('/booking')}`}>Services</Link>
        </div>

        <div className="desktop-actions">
          <Link to="/login" className="btn btn-outline" style={{ padding: '0.4rem 1rem' }}>
            <User size={18} /> Login
          </Link>
          <Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>Get Started</Link>
        </div>

        <button className="mobile-menu-btn" onClick={toggleMenu}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" className={`nav-link ${isActive('/')}`} onClick={closeMenu}>Home</Link>
          <Link to="/packages" className={`nav-link ${isActive('/packages')}`} onClick={closeMenu}>Packages</Link>
          <Link to="/booking" className={`nav-link ${isActive('/booking')}`} onClick={closeMenu}>Services</Link>
          <div className="mobile-actions">
             <Link to="/login" className="btn btn-outline" onClick={closeMenu}>Login</Link>
             <Link to="/register" className="btn btn-primary" onClick={closeMenu}>Get Started</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
