import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listProducts } from '../../api/products';
import { listCategories } from '../../api/categories';
import { listOrders } from '../../api/orders';
import { formatPrice } from '../../utils/format';

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    Promise.all([
      listProducts({ limit: 1 }),
      listCategories(),
      listOrders(),
    ]).then(([products, categories, orders]) => {
      const pending = orders.filter((o) => o.status === 'pending');
      const revenue = orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.totalAmount, 0);
      setStats({
        totalProducts: products.total,
        totalCategories: categories.length,
        totalOrders: orders.length,
        pendingOrders: pending.length,
        recentOrders: orders.slice(0, 5),
        revenue,
      });
    });
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy-950 mb-6">Dashboard</h1>

      {!stats ? (
        <p className="text-navy-600">Loading…</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard label="Products" value={stats.totalProducts} />
            <StatCard label="Categories" value={stats.totalCategories} />
            <StatCard label="Orders" value={stats.totalOrders} highlight={stats.pendingOrders > 0} />
            <StatCard label="Revenue (all orders)" value={formatPrice(stats.revenue)} />
          </div>

          <div className="rounded-2xl bg-white border border-navy-900/10">
            <div className="flex items-center justify-between px-6 py-4 border-b border-navy-900/10">
              <h2 className="font-display font-semibold text-navy-950">Recent Orders</h2>
              <Link to="/admin/orders" className="text-sm font-semibold text-navy-700 hover:text-navy-950">
                View all →
              </Link>
            </div>
            {stats.recentOrders.length === 0 ? (
              <p className="px-6 py-8 text-sm text-navy-600">No orders yet.</p>
            ) : (
              <div className="divide-y divide-navy-900/10">
                {stats.recentOrders.map((o) => (
                  <div key={o._id} className="flex items-center justify-between px-6 py-3 text-sm">
                    <div>
                      <p className="font-medium text-navy-950">{o.customer.name}</p>
                      <p className="text-navy-600">{new Date(o.createdAt).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="capitalize text-navy-600">{o.status}</span>
                      <span className="font-semibold text-navy-950">{formatPrice(o.totalAmount)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({ label, value, highlight }) {
  return (
    <div className={`rounded-2xl border p-5 ${highlight ? 'border-lime-400 bg-lime-400/10' : 'border-navy-900/10 bg-white'}`}>
      <p className="text-sm text-navy-600">{label}</p>
      <p className="font-display text-2xl font-bold text-navy-950 mt-1">{value}</p>
    </div>
  );
}
