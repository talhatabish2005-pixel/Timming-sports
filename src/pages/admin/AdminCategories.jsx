import { useEffect, useState } from 'react';
import { listCategories, createCategory, updateCategory, deleteCategory } from '../../api/categories';

const emptyForm = { name: '', description: '', image: '' };

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  function refresh() {
    setLoading(true);
    listCategories().then(setCategories).finally(() => setLoading(false));
  }

  useEffect(refresh, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await updateCategory(editingId, form);
      } else {
        await createCategory(form);
      }
      setForm(emptyForm);
      setEditingId(null);
      refresh();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  }

  function startEdit(cat) {
    setEditingId(cat._id);
    setForm({ name: cat.name, description: cat.description || '', image: cat.image || '' });
  }

  async function handleDelete(id) {
    if (!confirm('Delete this category? Products using it must be removed or reassigned first.')) return;
    try {
      await deleteCategory(id);
      refresh();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete category');
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy-950 mb-6">Categories</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="md:col-span-1 rounded-2xl border border-navy-900/10 bg-white p-6 space-y-4 h-fit">
          <h2 className="font-display font-semibold text-navy-950">
            {editingId ? 'Edit Category' : 'Add Category'}
          </h2>
          <div>
            <label className="block text-sm font-medium text-navy-950 mb-1">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
              className="w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-950 mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400"
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div className="flex gap-2">
            <button type="submit" className="flex-1 rounded-full bg-navy-950 py-2.5 text-sm font-semibold text-white hover:bg-lime-400 hover:text-navy-950 transition-colors">
              {editingId ? 'Save Changes' : 'Add Category'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setEditingId(null); setForm(emptyForm); }}
                className="rounded-full border border-navy-900/20 px-4 text-sm font-semibold text-navy-700"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="md:col-span-2 rounded-2xl border border-navy-900/10 bg-white divide-y divide-navy-900/10">
          {loading ? (
            <p className="p-6 text-sm text-navy-600">Loading…</p>
          ) : categories.length === 0 ? (
            <p className="p-6 text-sm text-navy-600">No categories yet.</p>
          ) : (
            categories.map((cat) => (
              <div key={cat._id} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="font-medium text-navy-950">{cat.name}</p>
                  <p className="text-xs text-navy-600">/{cat.slug}</p>
                </div>
                <div className="flex gap-3 text-sm font-medium">
                  <button onClick={() => startEdit(cat)} className="text-navy-700 hover:text-navy-950">Edit</button>
                  <button onClick={() => handleDelete(cat._id)} className="text-red-500 hover:text-red-700">Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
