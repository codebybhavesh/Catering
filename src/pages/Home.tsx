import { Link } from 'react-router-dom';
import { ChefHat, CalendarCheck, UtensilsCrossed, Star } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title">Make Your Events Unforgettable</h1>
          <p className="hero-subtitle">Premium Catering & Event Management Services</p>
          <div className="hero-actions flex gap-4 mt-8">
            <Link to="/packages" className="btn btn-primary btn-lg">Explore Packages</Link>
            <Link to="/booking" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'white' }}>Book Now</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us container py-20 text-center">
        <h2 className="section-title">Why Choose Nishant Events</h2>
        <div className="features-grid mt-8">
          <div className="feature-card">
            <div className="feature-icon"><ChefHat size={32} /></div>
            <h3>Master Chefs</h3>
            <p className="text-muted mt-2">Our culinary team crafts exquisite menus tailored to your taste.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><CalendarCheck size={32} /></div>
            <h3>Flawless Planning</h3>
            <p className="text-muted mt-2">Every detail managed meticulously for a stress-free event.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><UtensilsCrossed size={32} /></div>
            <h3>Premium Quality</h3>
            <p className="text-muted mt-2">Highest quality ingredients and elegant presentation.</p>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="featured-packages bg-light py-20">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="section-title mb-0">Featured Packages</h2>
            <Link to="/packages" className="btn btn-outline">View All</Link>
          </div>
          <div className="package-grid">
            {[ 
              { title: 'Royal Wedding Feast', price: '$85', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80' },
              { title: 'Corporate Executive Gala', price: '$65', img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80' },
              { title: 'Luxury Birthday Buffet', price: '$45', img: 'https://images.unsplash.com/photo-1530103862676-de4c9de1285e?auto=format&fit=crop&w=600&q=80' }
            ].map((pkg, i) => (
              <div key={i} className="card package-card">
                <div className="card-img" style={{ backgroundImage: `url(${pkg.img})` }}></div>
                <div className="card-content">
                  <h3>{pkg.title}</h3>
                  <div className="flex justify-between items-center mt-4 pt-4 border-top">
                    <span className="price text-primary font-bold">{pkg.price} <span className="text-sm font-normal text-muted">/ plate</span></span>
                    <Link to="/booking" className="btn btn-primary btn-sm">Book</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="event-types container py-20">
        <h2 className="section-title text-center">Events We Cater</h2>
        <div className="events-grid mt-8">
          <div className="event-card" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80')" }}>
            <div className="event-overlay">
              <h3>Weddings</h3>
            </div>
          </div>
          <div className="event-card" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=600&q=80')" }}>
            <div className="event-overlay">
              <h3>Corporate</h3>
            </div>
          </div>
          <div className="event-card" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80')" }}>
            <div className="event-overlay">
              <h3>Birthdays</h3>
            </div>
          </div>
          <div className="event-card" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=600&q=80')" }}>
            <div className="event-overlay">
              <h3>Private Parties</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials bg-light py-20">
        <div className="container text-center">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="testimonials-grid mt-8">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="testimonial-card card">
                <div className="flex justify-center text-primary mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} fill="currentColor" size={18} />)}
                </div>
                <p className="text-muted italic">"Absolutely phenomenal service! The food was extraordinary and the staff was extremely professional. Highly recommended for any major event."</p>
                <div className="mt-4 font-bold text-secondary">- Sarah Johnson</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
