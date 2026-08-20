import { useEffect, useState } from 'react';
import { listOrders, updateOrderStatus } from '../../api/orders';
import { formatPrice } from '../../utils/format';

const STATUSES = ['pending', 'contacted', 'confirmed', 'completed', 'cancelled'];

const statusStyles = {
  pending: 'bg-amber-100 text-amber-700',
  contacted: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-indigo-100 text-indigo-700',
  completed: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState(null);
  const [filter, setFilter] = useState('');
  const [expanded, setExpanded] = useState(null);

  function refresh() {
    listOrders(filter ? { status: filter } : {}).then(setOrders);
  }

  useEffect(refresh, [filter]);

  async function handleStatusChange(id, status) {
    await updateOrderStatus(id, { status });
    refresh();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-950">Orders</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-navy-900/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400"
        >
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className="rounded-2xl border border-navy-900/10 bg-white divide-y divide-navy-900/10">
        {!orders ? (
          <p className="p-6 text-sm text-navy-600">Loading…</p>
        ) : orders.length === 0 ? (
          <p className="p-6 text-sm text-navy-600">No orders found.</p>
        ) : (
          orders.map((o) => (
            <div key={o._id} className="p-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <button
                    onClick={() => setExpanded(expanded === o._id ? null : o._id)}
                    className="font-medium text-navy-950 hover:text-lime-500 text-left"
                  >
                    {o.customer.name} · {o.customer.phone}
                  </button>
                  <p className="text-xs text-navy-600 mt-0.5">
                    {new Date(o.createdAt).toLocaleString()} · {o.items.length} item(s)
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-navy-950">{formatPrice(o.totalAmount)}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[o.status]}`}>
                    {o.status}
                  </span>
                  <select
                    value={o.status}
                    onChange={(e) => handleStatusChange(o._id, e.target.value)}
                    className="rounded-lg border border-navy-900/15 px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-lime-400"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>

              {expanded === o._id && (
                <div className="mt-4 rounded-xl bg-navy-950/5 p-4 text-sm space-y-3">
                  <p className="text-navy-700"><strong>Address:</strong> {o.customer.address}, {o.customer.city}</p>
                  {o.customer.notes && <p className="text-navy-700"><strong>Notes:</strong> {o.customer.notes}</p>}
                  <div className="divide-y divide-navy-900/10">
                    {o.items.map((item, i) => (
                      <div key={i} className="flex justify-between py-2">
                        <span>{item.name} × {item.qty}</span>
                        <span className="font-medium">{formatPrice(item.price * item.qty)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
