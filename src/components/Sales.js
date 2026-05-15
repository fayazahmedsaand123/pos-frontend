import { useState, useEffect } from 'react';

const API = 'http://127.0.0.1:8000/api';

function Sales() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch(`${API}/products`).then(r => r.json()).then(data => setProducts(data));
    fetchOrders();
  }, []);

  function fetchOrders() {
    fetch(`${API}/orders`).then(r => r.json()).then(data => setOrders(data));
  }

  function addToCart(product) {
    const exists = cart.find(c => c.id === product.id);
    if (exists) {
      setCart(cart.map(c => c.id === product.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter(c => c.id !== id));
  }

  function getTotal() {
    return cart.reduce((sum, c) => sum + (c.price * c.qty), 0);
  }

  function checkout() {
    if (cart.length === 0) return;
    fetch(`${API}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        total: getTotal(),
        items: cart.map(c => ({
          product_id: c.id,
          quantity: c.qty,
          price: c.price
        }))
      })
    }).then(() => {
      setCart([]);
      fetch(`${API}/products`).then(r => r.json()).then(data => setProducts(data));
      fetchOrders();
      alert('Order placed successfully!');
    });
  }

  return (
    <div className="container mt-4">
      <h2>Sales</h2>
      <div className="row">

        {/* Products */}
        <div className="col-md-5">
          <h5>Products</h5>
          <table className="table table-bordered table-sm">
            <thead className="table-dark">
              <tr><th>Name</th><th>Price</th><th>Stock</th><th></th></tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>Rs. {p.price}</td>
                  <td>{p.stock}</td>
                  <td>
                    <button className="btn btn-success btn-sm"
                      disabled={p.stock === 0}
                      onClick={() => addToCart(p)}>
                      {p.stock === 0 ? 'Out' : 'Add'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cart */}
        <div className="col-md-4">
          <h5>Cart</h5>
          {cart.length === 0 && <p className="text-muted">No items in cart.</p>}
          <table className="table table-bordered table-sm">
            <tbody>
              {cart.map(c => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>x{c.qty}</td>
                  <td>Rs. {c.price * c.qty}</td>
                  <td>
                    <button className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(c.id)}>X</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {cart.length > 0 && (
            <div>
              <h5>Total: Rs. {getTotal()}</h5>
              <button className="btn btn-primary w-100" onClick={checkout}>
                Checkout
              </button>
            </div>
          )}
        </div>

        {/* Orders */}
        <div className="col-md-3">
          <h5>Recent Orders</h5>
          {orders.map(o => (
            <div key={o.id} className="card mb-2 p-2">
              <small>Order #{o.id}</small>
              <strong>Rs. {o.total}</strong>
              <small className="text-success">{o.status}</small>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Sales;