import { useState, useEffect } from 'react';

const API = 'http://127.0.0.1:8000/api';

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetch(`${API}/categories`).then(r => r.json()).then(data => setCategories(data));
  }, []);

  function fetchProducts() {
    fetch(`${API}/products`).then(r => r.json()).then(data => setProducts(data));
  }

  function save() {
    if (!name || !price || !stock || !categoryId) return;
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${API}/products/${editId}` : `${API}/products`;
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price, stock, category_id: categoryId })
    }).then(() => { fetchProducts(); clearForm(); });
  }

  function edit(p) {
    setEditId(p.id); setName(p.name);
    setPrice(p.price); setStock(p.stock);
    setCategoryId(p.category_id);
  }

  function remove(id) {
    fetch(`${API}/products/${id}`, { method: 'DELETE' }).then(() => fetchProducts());
  }

  function clearForm() {
    setName(''); setPrice(''); setStock('');
    setCategoryId(''); setEditId(null);
  }

  return (
    <div className="container mt-4">
      <h2>Products</h2>
      <div className="row mb-3 g-2">
        <div className="col-md-3">
          <input className="form-control" placeholder="Product name"
            value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="col-md-2">
          <input className="form-control" placeholder="Price"
            type="number" value={price} onChange={e => setPrice(e.target.value)} />
        </div>
        <div className="col-md-2">
          <input className="form-control" placeholder="Stock"
            type="number" value={stock} onChange={e => setStock(e.target.value)} />
        </div>
        <div className="col-md-2">
          <select className="form-select" value={categoryId}
            onChange={e => setCategoryId(e.target.value)}>
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <button className="btn btn-primary me-2" onClick={save}>
            {editId ? 'Update' : 'Add'}
          </button>
          {editId && <button className="btn btn-secondary" onClick={clearForm}>Cancel</button>}
        </div>
      </div>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>#</th><th>Name</th><th>Price</th>
            <th>Stock</th><th>Category</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, i) => (
            <tr key={p.id}>
              <td>{i + 1}</td>
              <td>{p.name}</td>
              <td>Rs. {p.price}</td>
              <td>{p.stock}</td>
              <td>{p.category ? p.category.name : '-'}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => edit(p)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => remove(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;