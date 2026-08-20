import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listProducts, deleteProduct } from '../../api/products';
import { formatPrice } from '../../utils/format';

export default function AdminProducts() {
  const [products, setProducts] = useState(null);

  function refresh() {
    listProducts({ limit: 100, sort: 'name' }).then((res) => setProducts(res.items));
  }

  useEffect(refresh, []);

  async function handleDelete(id, name) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    await deleteProduct(id);
    refresh();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-950">Products</h1>
        <Link
          to="/admin/products/new"
          className="rounded-full bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lime-400 hover:text-navy-950 transition-colors"
        >
          + Add Product
        </Link>
      </div>

      <div className="rounded-2xl border border-navy-900/10 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-navy-950/5 text-left text-navy-700">
              <tr>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Price</th>
                <th className="px-5 py-3 font-medium">Stock</th>
                <th className="px-5 py-3 font-medium">Featured</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-900/10">
              {!products ? (
                <tr><td colSpan={6} className="px-5 py-6 text-navy-600">Loading…</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-6 text-navy-600">No products yet.</td></tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.images?.[0]} alt="" className="h-10 w-10 rounded-lg object-cover bg-navy-900" />
                        <span className="font-medium text-navy-950">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-navy-600">{p.category?.name || '—'}</td>
                    <td className="px-5 py-3 text-navy-950">{formatPrice(p.discountPrice ?? p.price)}</td>
                    <td className="px-5 py-3">
                      <span className={p.stock <= 0 ? 'text-red-500' : 'text-navy-950'}>{p.stock}</span>
                    </td>
                    <td className="px-5 py-3">{p.featured ? '★' : ''}</td>
                    <td className="px-5 py-3 text-right space-x-3 whitespace-nowrap">
                      <Link to={`/admin/products/${p._id}/edit`} className="font-medium text-navy-700 hover:text-navy-950">Edit</Link>
                      <button onClick={() => handleDelete(p._id, p.name)} className="font-medium text-red-500 hover:text-red-700">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
