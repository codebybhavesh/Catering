// Global footer component
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Camera, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/">
            <img src="/logo.png" alt="Nishant Events Logo" className="footer-logo-img" />
          </Link>
          <p className="text-muted mt-4">
            Creating unforgettable moments and premium catering experiences for your special occasions.
          </p>
          <div className="social-links mt-4">
            <a href="#" className="social-icon"><Globe size={20} /></a>
            <a href="#" className="social-icon"><Camera size={20} /></a>
            <a href="#" className="social-icon"><MessageCircle size={20} /></a>
          </div>
        </div>
        
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/packages">Our Packages</Link></li>
            <li><Link to="/booking">Book an Event</Link></li>
            <li><Link to="/login">Customer Portal</Link></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h3>Services</h3>
          <ul>
            <li><a href="#">Wedding Catering</a></li>
            <li><a href="#">Corporate Events</a></li>
            <li><a href="#">Birthday Parties</a></li>
            <li><a href="#">Private Dinners</a></li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <ul>
             <li className="flex items-center gap-2 text-muted">
               <Phone size={18} className="text-primary"/> +1 234 567 8900
             </li>
             <li className="flex items-center gap-2 text-muted">
               <Mail size={18} className="text-primary"/> hello@luxeevents.com
             </li>
             <li className="flex items-center gap-2 text-muted">
               <MapPin size={18} className="text-primary"/> 123 Event Avenue, NY 10001
             </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom text-center">
        <p className="text-muted">&copy; {new Date().getFullYear()} Nishant Events. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
