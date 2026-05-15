import { useState, useEffect } from 'react';

const API = 'http://127.0.0.1:8000/api/categories';

function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => { fetchCategories(); }, []);

  function fetchCategories() {
    fetch(API).then(r => r.json()).then(data => setCategories(data));
  }

  function save() {
    if (!name) return;
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${API}/${editId}` : API;
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    }).then(() => { fetchCategories(); setName(''); setEditId(null); });
  }

  function edit(cat) { setEditId(cat.id); setName(cat.name); }

  function remove(id) {
    fetch(`${API}/${id}`, { method: 'DELETE' }).then(() => fetchCategories());
  }

  return (
    <div className="container mt-4">
      <h2>Categories</h2>
      <div className="row mb-3">
        <div className="col-md-4">
          <input className="form-control" placeholder="Category name"
            value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="col-md-3">
          <button className="btn btn-primary me-2" onClick={save}>
            {editId ? 'Update' : 'Add'}
          </button>
          {editId && <button className="btn btn-secondary" onClick={() => { setEditId(null); setName(''); }}>Cancel</button>}
        </div>
      </div>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr><th>#</th><th>Name</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {categories.map((cat, i) => (
            <tr key={cat.id}>
              <td>{i + 1}</td>
              <td>{cat.name}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => edit(cat)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => remove(cat.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Categories;