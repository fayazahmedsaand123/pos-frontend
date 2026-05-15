import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">POS System</Link>
        <div className="navbar-nav">
          <Link className="nav-link text-white" to="/">Dashboard</Link>
          <Link className="nav-link text-white" to="/categories">Categories</Link>
          <Link className="nav-link text-white" to="/products">Products</Link>
          <Link className="nav-link text-white" to="/sales">Sales</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;