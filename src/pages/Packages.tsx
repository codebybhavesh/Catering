import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';
import './Packages.css';

const packages = [
  {
    id: 1,
    title: 'Royal Wedding Feast',
    price: 85,
    minGuests: 50,
    img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80',
    description: 'A luxurious multi-course meal featuring prime cuts, exquisite appetizers, and a dedicated dessert bar.',
    features: ['5-Course Meal', 'Champagne Toast', 'Premium Linens', 'Dedicated Servers']
  },
  {
    id: 2,
    title: 'Corporate Executive Gala',
    price: 65,
    minGuests: 20,
    img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80',
    description: 'Professional catering designed to impress executives and clients with modern, clean culinary offerings.',
    features: ['Gourmet Buffet', 'Coffee & Tea Station', 'Dietary Options Accommodated']
  },
  {
    id: 3,
    title: 'Luxury Birthday Buffet',
    price: 45,
    minGuests: 15,
    img: 'https://images.unsplash.com/photo-1530103862676-de4c9de1285e?auto=format&fit=crop&w=600&q=80',
    description: 'A vibrant and fun menu perfect for celebrations, featuring live stations and customizable desserts.',
    features: ['Live Pasta Station', 'Custom Cake Included', 'Mocktail Bar']
  },
  {
    id: 4,
    title: 'Intimate Dinner Party',
    price: 120,
    minGuests: 8,
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
    description: 'Exclusive private chef experience in your home or chosen venue.',
    features: ['Private Chef', 'Custom Menu Design', 'Wine Pairing Provided']
  },
  {
    id: 5,
    title: 'Outdoor BBQ & Grill',
    price: 55,
    minGuests: 30,
    img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80',
    description: 'High-end barbecue experience with smoked meats, gourmet sides, and casual elegance.',
    features: ['Live Grill Station', 'Gourmet Sides Buffet', 'Craft Beer Options']
  },
  {
    id: 6,
    title: 'Garden Tea Party',
    price: 35,
    minGuests: 20,
    img: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=600&q=80',
    description: 'Elegant afternoon tea featuring finger sandwiches, scones, and premium tea selections.',
    features: ['Premium Teas', 'Petit Fours', 'Floral Arrangements']
  }
];

const Packages = () => {
  return (
    <div className="packages-page py-20 mt-8">
      <div className="container text-center mb-12">
        <h1 className="section-title">Catering Packages</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Discover our curated selection of premium catering packages designed to make your next event extraordinary.
        </p>
      </div>

      <div className="container package-catalog-grid">
        {packages.map(pkg => (
          <div key={pkg.id} className="card package-card-large">
            <div className="card-img-large" style={{ backgroundImage: `url(${pkg.img})` }}>
              <div className="price-tag">${pkg.price} <span>/plate</span></div>
            </div>
            <div className="card-content-large">
              <h2>{pkg.title}</h2>
              <div className="meta flex gap-4 mt-2 mb-4 text-sm text-muted">
                <span className="flex items-center gap-1"><Users size={16} /> Min {pkg.minGuests} Guests</span>
              </div>
              <p className="description mb-4">{pkg.description}</p>
              
              <div className="features mb-6">
                <span className="font-bold block mb-2 text-secondary">Includes:</span>
                <ul className="text-sm text-muted">
                  {pkg.features.map((feature, i) => (
                    <li key={i}>• {feature}</li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-between items-center mt-auto border-top pt-4">
                <button className="btn text-primary">Details</button>
                <Link to={`/booking?package=${pkg.id}`} className="btn btn-primary btn-sm flex items-center gap-2">Book Now <ArrowRight size={14} /></Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Packages;
