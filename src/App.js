import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Categories from './components/Categories';
import Products from './components/Products';
import Sales from './components/Sales';

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/products" element={<Products />} />
            <Route path="/sales" element={<Sales />} />
          </Routes>
        </div>
        <footer className="bg-dark text-white text-center py-3">
          <p className="mb-0">© 2026 POS System — Built by <strong>Fayaz Ahmed</strong> | Laravel + React</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;