import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Calendar, Users, Utensils, HandPlatter } from 'lucide-react';
import './Booking.css';

const packageOptions = [
  { id: 1, title: 'Royal Wedding Feast', price: 85 },
  { id: 2, title: 'Corporate Executive Gala', price: 65 },
  { id: 3, title: 'Luxury Birthday Buffet', price: 45 },
  { id: 4, title: 'Intimate Dinner Party', price: 120 },
  { id: 5, title: 'Outdoor BBQ & Grill', price: 55 },
  { id: 6, title: 'Garden Tea Party', price: 35 },
];

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialPackageId = queryParams.get('package') ? parseInt(queryParams.get('package')!) : 1;

  const [formData, setFormData] = useState({
    eventType: 'Wedding',
    date: '',
    guests: 50,
    packageId: initialPackageId,
    notes: ''
  });

  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const selectedPkg = packageOptions.find(p => p.id === Number(formData.packageId));
    if (selectedPkg && formData.guests) {
      setTotalPrice(selectedPkg.price * Number(formData.guests));
    } else {
      setTotalPrice(0);
    }
  }, [formData.packageId, formData.guests]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for actual booking logic (e.g., Firebase)
    alert(`Booking submitted successfully! Total: $${totalPrice}`);
    navigate('/dashboard');
  };

  return (
    <div className="booking-page container py-20 mt-8 flex justify-center">
      <div className="booking-wrapper card">
        <div className="booking-header">
          <h2 className="font-serif">Book Your Event</h2>
          <p className="text-muted" style={{color: 'rgba(255,255,255,0.8)'}}>Fill out the details below to secure your catering services.</p>
        </div>
        
        <form className="booking-form p-6" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label><Calendar size={16} /> Event Date</label>
              <input 
                type="date" 
                className="input" 
                name="date" 
                required 
                value={formData.date} 
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="form-group">
              <label><HandPlatter size={16} /> Event Type</label>
              <select className="select" name="eventType" value={formData.eventType} onChange={handleChange}>
                <option value="Wedding">Wedding</option>
                <option value="Corporate">Corporate Event</option>
                <option value="Birthday">Birthday Party</option>
                <option value="Private">Private Dinner</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-grid mt-4">
            <div className="form-group">
              <label><Users size={16} /> Number of Guests</label>
              <input 
                type="number" 
                className="input" 
                name="guests" 
                min="10" 
                required 
                value={formData.guests} 
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label><Utensils size={16} /> Catering Package</label>
              <select className="select" name="packageId" value={formData.packageId} onChange={handleChange}>
                {packageOptions.map(pkg => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.title} (${pkg.price}/plate)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group mt-4 flex-col">
            <label style={{marginBottom: '0.5rem', display: 'block'}}>Special Requirements & Notes</label>
            <textarea 
              className="input w-full" 
              name="notes" 
              rows={4} 
              placeholder="Any dietary restrictions, theme colors, specific times..."
              value={formData.notes}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="price-summary-box mt-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-muted">Estimated Subtotal</span>
              <span className="font-bold text-lg text-secondary">${totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-top">
              <span className="font-bold text-secondary">Estimated Total</span>
              <span className="font-bold text-primary" style={{fontSize: '1.5rem'}}>${totalPrice.toLocaleString()}</span>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-6 btn-lg" style={{fontSize: '1.1rem', padding: '1rem'}}>
            Submit Booking Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
