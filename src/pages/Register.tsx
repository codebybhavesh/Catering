import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, UserPlus, User } from 'lucide-react';
import './Auth.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [role, setRole] = useState('Customer');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder register logic
    if (role === 'Admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container card">
        <div className="text-center mb-6">
          <h2 className="font-serif text-secondary mb-2" style={{fontSize: '2rem'}}>Create Account</h2>
          <p className="text-muted">Join Nishant Events and start planning</p>
        </div>

        <div className="role-selector mb-6">
          <button 
            type="button" 
            className={`role-btn ${role === 'Customer' ? 'active' : ''}`}
            onClick={() => setRole('Customer')}
          >
            Customer
          </button>
          <button 
            type="button" 
            className={`role-btn ${role === 'Admin' ? 'active' : ''}`}
            onClick={() => setRole('Admin')}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-with-icon">
              <User className="input-icon" size={18} />
              <input 
                type="text" 
                className="input" 
                required 
                placeholder="John Doe"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div className="form-group mt-4">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail className="input-icon" size={18} />
              <input 
                type="email" 
                className="input" 
                required 
                placeholder="you@example.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>
          
          <div className="form-group mt-4">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock className="input-icon" size={18} />
              <input 
                type="password" 
                className="input" 
                required 
                placeholder="••••••••"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-6 flex justify-center items-center gap-2">
            <UserPlus size={18} /> Create Account
          </button>
        </form>

        <p className="text-center mt-6 text-muted">
          Already have an account? <Link to="/login" className="text-primary font-bold">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
