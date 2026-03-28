import { useState } from 'react';
import { Calendar, Clock, LogOut, CheckCircle, XCircle, FileText } from 'lucide-react';
import './Dashboard.css';
import { Link, useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [bookings] = useState([
    { id: 'BKG-1029', event: 'Corporate Executive Gala', date: '2026-05-15', guests: 50, total: 3250, status: 'Approved' },
    { id: 'BKG-1045', event: 'Royal Wedding Feast', date: '2026-08-22', guests: 150, total: 12750, status: 'Pending' },
    { id: 'BKG-0982', event: 'Luxury Birthday Buffet', date: '2025-11-10', guests: 30, total: 1350, status: 'Completed' },
  ]);

  const handleLogout = () => {
    navigate('/login');
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Approved': return <CheckCircle size={16} className="text-success" />;
      case 'Pending': return <Clock size={16} className="text-warning" />;
      case 'Completed': return <CheckCircle size={16} className="text-primary" />;
      case 'Rejected': return <XCircle size={16} className="text-error" />;
      default: return null;
    }
  };

  const getStatusClass = (status: string) => status.toLowerCase();

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <h3>Customer Portal</h3>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="active"><Calendar size={20} /> My Bookings</a>
          <a href="#"><FileText size={20} /> Invoices</a>
          <button onClick={handleLogout} className="logout-btn mt-auto"><LogOut size={20} /> Logout</button>
        </nav>
      </aside>

      <main className="dashboard-content">
        <div className="dashboard-header flex justify-between items-center mb-8">
          <div>
            <h1 className="font-serif">My Bookings</h1>
            <p className="text-muted">Manage all your catering requests</p>
          </div>
          <Link to="/booking" className="btn btn-primary">New Booking</Link>
        </div>

        <div className="card table-container">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Event Type</th>
                <th>Date</th>
                <th>Guests</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(bkg => (
                <tr key={bkg.id}>
                  <td className="font-bold">{bkg.id}</td>
                  <td>{bkg.event}</td>
                  <td>{bkg.date}</td>
                  <td>{bkg.guests}</td>
                  <td className="font-bold">${bkg.total.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge status-${getStatusClass(bkg.status)}`}>
                      {getStatusIcon(bkg.status)} {bkg.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-outline btn-sm">View Invoice</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bookings.length === 0 && (
            <div className="text-center py-8 text-muted">No bookings found.</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
