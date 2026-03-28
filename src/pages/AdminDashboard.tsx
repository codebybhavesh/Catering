import { useState } from 'react';
import { LayoutDashboard, Package, CalendarCheck, Users, Banknote, LogOut, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('bookings');

  // Placeholder data
  const [bookings, setBookings] = useState([
    { id: 'BKG-1029', customer: 'John Doe', event: 'Corporate Executive Gala', date: '2026-05-15', total: 3250, status: 'Pending' },
    { id: 'BKG-1045', customer: 'Sarah Smith', event: 'Royal Wedding Feast', date: '2026-08-22', total: 12750, status: 'Pending' },
    { id: 'BKG-1050', customer: 'Mike Johnson', event: 'Outdoor BBQ', date: '2026-06-10', total: 2200, status: 'Approved' },
  ]);

  const handleAction = (id: string, action: 'Approved' | 'Rejected') => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: action } : b));
  };

  const handleLogout = () => navigate('/login');

  return (
    <div className="dashboard-layout admin-theme">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <h3>Admin Panel</h3>
        </div>
        <nav className="sidebar-nav">
          <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button className={activeTab === 'bookings' ? 'active' : ''} onClick={() => setActiveTab('bookings')}>
            <CalendarCheck size={20} /> Manage Bookings
          </button>
          <button className={activeTab === 'packages' ? 'active' : ''} onClick={() => setActiveTab('packages')}>
            <Package size={20} /> Catering Packages
          </button>
          <button onClick={handleLogout} className="logout-btn mt-auto"><LogOut size={20} /> Logout</button>
        </nav>
      </aside>

      <main className="dashboard-content bg-light">
        <div className="dashboard-header mb-8">
          <h1 className="font-serif">Admin Dashboard</h1>
          <p className="text-muted">Overview & Management</p>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards mb-8">
          <div className="card summary-card">
            <div className="summary-icon bg-primary-light text-primary"><Banknote size={24} /></div>
            <div className="summary-info">
              <p className="text-muted">Total Revenue</p>
              <h3>$45,850</h3>
            </div>
          </div>
          <div className="card summary-card">
            <div className="summary-icon bg-success-light text-success"><CalendarCheck size={24} /></div>
            <div className="summary-info">
              <p className="text-muted">Active Bookings</p>
              <h3>24</h3>
            </div>
          </div>
          <div className="card summary-card">
            <div className="summary-icon bg-warning-light text-warning"><Users size={24} /></div>
            <div className="summary-info">
              <p className="text-muted">New Requests</p>
              <h3>{bookings.filter(b => b.status === 'Pending').length}</h3>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        {activeTab === 'bookings' && (
          <div className="card table-container">
             <div className="p-4 border-bottom" style={{padding: '1.5rem', borderBottom: '1px solid var(--border-color)'}}>
               <h3 className="font-sans">Recent Booking Requests</h3>
             </div>
             <table className="dashboard-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Event</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(bkg => (
                  <tr key={bkg.id}>
                    <td className="font-bold">{bkg.id}</td>
                    <td>{bkg.customer}</td>
                    <td>{bkg.event}</td>
                    <td>{bkg.date}</td>
                    <td className="font-bold">${bkg.total.toLocaleString()}</td>
                    <td>
                      <span className={`status-badge status-${bkg.status.toLowerCase()}`}>
                        {bkg.status}
                      </span>
                    </td>
                    <td>
                      {bkg.status === 'Pending' ? (
                        <div className="flex gap-2">
                          <button className="icon-btn btn-success" onClick={() => handleAction(bkg.id, 'Approved')} title="Approve"><Check size={16}/></button>
                          <button className="icon-btn btn-error" onClick={() => handleAction(bkg.id, 'Rejected')} title="Reject"><X size={16}/></button>
                        </div>
                      ) : (
                        <span className="text-muted text-sm">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
