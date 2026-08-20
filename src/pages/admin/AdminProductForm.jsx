import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { listCategories } from '../../api/categories';
import { getProductById, createProduct, updateProduct } from '../../api/products';

const emptyForm = {
  name: '',
  category: '',
  brand: '',
  price: '',
  discountPrice: '',
  stock: '',
  description: '',
  images: '',
  featured: false,
};

export default function AdminProductForm() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [specs, setSpecs] = useState([{ key: '', value: '' }]);
  const [loading, setLoading] = useState(isEditing);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    listCategories().then(setCategories);
  }, []);

  useEffect(() => {
    if (!isEditing) return;
    getProductById(id).then((product) => {
      setForm({
        name: product.name,
        category: product.category?._id || '',
        brand: product.brand || '',
        price: product.price,
        discountPrice: product.discountPrice ?? '',
        stock: product.stock,
        description: product.description || '',
        images: (product.images || []).join('\n'),
        featured: product.featured,
      });
      const specEntries = Object.entries(product.specs || {});
      setSpecs(specEntries.length ? specEntries.map(([key, value]) => ({ key, value })) : [{ key: '', value: '' }]);
      setLoading(false);
    }).catch(() => {
      setError('Could not load product');
      setLoading(false);
    });
  }, [id, isEditing]);

  function updateField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function updateSpec(index, key, value) {
    setSpecs((prev) => prev.map((s, i) => (i === index ? { ...s, [key]: value } : s)));
  }

  function addSpecRow() {
    setSpecs((prev) => [...prev, { key: '', value: '' }]);
  }

  function removeSpecRow(index) {
    setSpecs((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.name || !form.category || !form.price || form.stock === '') {
      setError('Name, category, price and stock are required.');
      return;
    }

    const payload = {
      name: form.name,
      category: form.category,
      brand: form.brand,
      price: Number(form.price),
      discountPrice: form.discountPrice === '' ? null : Number(form.discountPrice),
      stock: Number(form.stock),
      description: form.description,
      images: form.images.split('\n').map((s) => s.trim()).filter(Boolean),
      featured: form.featured,
      specs: Object.fromEntries(specs.filter((s) => s.key.trim()).map((s) => [s.key.trim(), s.value])),
    };

    setSaving(true);
    try {
      if (isEditing) {
        await updateProduct(id, payload);
      } else {
        await createProduct(payload);
      }
      navigate('/admin/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save product');
      setSaving(false);
    }
  }

  if (loading) return <p className="text-navy-600">Loading…</p>;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/admin/products" className="text-navy-600 hover:text-navy-950">← Back</Link>
        <h1 className="font-display text-2xl font-bold text-navy-950">
          {isEditing ? 'Edit Product' : 'Add Product'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-navy-900/10 bg-white p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Name *">
            <input value={form.name} onChange={(e) => updateField('name', e.target.value)} required className={inputCls} />
          </Field>
          <Field label="Category *">
            <select value={form.category} onChange={(e) => updateField('category', e.target.value)} required className={inputCls}>
              <option value="">Select category…</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Brand">
            <input value={form.brand} onChange={(e) => updateField('brand', e.target.value)} className={inputCls} />
          </Field>
          <Field label="Stock *">
            <input type="number" min="0" value={form.stock} onChange={(e) => updateField('stock', e.target.value)} required className={inputCls} />
          </Field>
          <Field label="Price (Rs.) *">
            <input type="number" min="0" value={form.price} onChange={(e) => updateField('price', e.target.value)} required className={inputCls} />
          </Field>
          <Field label="Discount Price (Rs.)">
            <input type="number" min="0" value={form.discountPrice} onChange={(e) => updateField('discountPrice', e.target.value)} className={inputCls} />
          </Field>
        </div>

        <Field label="Description">
          <textarea value={form.description} onChange={(e) => updateField('description', e.target.value)} rows={4} className={inputCls} />
        </Field>

        <Field label="Image URLs (one per line)">
          <textarea value={form.images} onChange={(e) => updateField('images', e.target.value)} rows={3} placeholder="https://…" className={inputCls} />
        </Field>

        <div>
          <p className="block text-sm font-medium text-navy-950 mb-2">Specs</p>
          <div className="space-y-2">
            {specs.map((spec, i) => (
              <div key={i} className="flex gap-2">
                <input placeholder="Key (e.g. Weight)" value={spec.key} onChange={(e) => updateSpec(i, 'key', e.target.value)} className={inputCls} />
                <input placeholder="Value (e.g. 85g)" value={spec.value} onChange={(e) => updateSpec(i, 'value', e.target.value)} className={inputCls} />
                <button type="button" onClick={() => removeSpecRow(i)} className="text-red-500 px-2">✕</button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addSpecRow} className="mt-2 text-sm font-semibold text-navy-700 hover:text-navy-950">
            + Add spec
          </button>
        </div>

        <label className="flex items-center gap-2 text-sm font-medium text-navy-950">
          <input type="checkbox" checked={form.featured} onChange={(e) => updateField('featured', e.target.checked)} />
          Feature on homepage
        </label>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-navy-950 px-8 py-3 text-sm font-semibold text-white hover:bg-lime-400 hover:text-navy-950 transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving…' : isEditing ? 'Save Changes' : 'Add Product'}
        </button>
      </form>
    </div>
  );
}

const inputCls = 'w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400';

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy-950 mb-1">{label}</label>
      {children}
    </div>
  );
}
