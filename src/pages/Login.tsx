import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [role, setRole] = useState('Customer');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder login logic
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
          <h2 className="font-serif text-secondary mb-2" style={{fontSize: '2rem'}}>Welcome Back</h2>
          <p className="text-muted">Sign in to your Nishant Events account</p>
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
            <div className="flex justify-between items-center mb-1">
              <label style={{marginBottom: 0}}>Password</label>
              <a href="#" className="forgot-password">Forgot password?</a>
            </div>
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
            <LogIn size={18} /> Sign In
          </button>
        </form>

        <p className="text-center mt-6 text-muted">
          Don't have an account? <Link to="/register" className="text-primary font-bold">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
