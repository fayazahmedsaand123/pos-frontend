import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [stats, setStats] = useState({});
  const API = 'http://127.0.0.1:8000/api';
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API}/dashboard`)
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>
      <div className="row mt-3">
        <div className="col-md-3">
          <div className="card text-white bg-primary p-3"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate('/sales')}>
            <h5>Total Sales</h5>
            <h2>{stats.total_sales || 0}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-success p-3"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate('/sales')}>
            <h5>Total Revenue</h5>
            <h2>Rs. {stats.total_revenue || 0}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-warning p-3"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate('/products')}>
            <h5>Total Products</h5>
            <h2>{stats.total_products || 0}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-danger p-3"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate('/categories')}>
            <h5>Categories</h5>
            <h2>{stats.total_categories || 0}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;