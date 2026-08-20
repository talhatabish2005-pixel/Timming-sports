import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { placeOrder } from '../api/orders';
import { formatPrice, buildWhatsappOrderLink } from '../utils/format';

const initialForm = { name: '', phone: '', address: '', city: '', notes: '' };

export default function Checkout() {
  const { items, totalAmount, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-navy-950">Nothing to check out</h1>
        <p className="text-navy-600 mt-2">Add some products to your cart first.</p>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-navy-950 px-8 py-3 font-semibold text-white hover:bg-lime-400 hover:text-navy-950 transition-colors">
          Browse Products
        </Link>
      </div>
    );
  }

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.name || !form.phone || !form.address || !form.city) {
      setError('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      const order = await placeOrder({
        customer: form,
        items: items.map((i) => ({ productId: i.productId, qty: i.qty })),
      });

      const whatsappLink = buildWhatsappOrderLink(order);
      clearCart();
      window.location.href = whatsappLink;
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong placing your order. Please try again.');
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl font-bold text-navy-950 mb-8">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-950 mb-1">Full Name *</label>
            <input name="name" value={form.name} onChange={handleChange} required
              className="w-full rounded-lg border border-navy-900/15 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-lime-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-950 mb-1">Phone Number *</label>
            <input name="phone" value={form.phone} onChange={handleChange} required placeholder="03XX-XXXXXXX"
              className="w-full rounded-lg border border-navy-900/15 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-lime-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-950 mb-1">Address *</label>
            <input name="address" value={form.address} onChange={handleChange} required
              className="w-full rounded-lg border border-navy-900/15 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-lime-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-950 mb-1">City *</label>
            <input name="city" value={form.city} onChange={handleChange} required
              className="w-full rounded-lg border border-navy-900/15 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-lime-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-950 mb-1">Order Notes (optional)</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} rows={3}
              className="w-full rounded-lg border border-navy-900/15 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-lime-400" />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-navy-950 py-3 font-semibold text-white hover:bg-lime-400 hover:text-navy-950 transition-colors disabled:opacity-50"
          >
            {submitting ? 'Placing order…' : 'Place Order & Confirm on WhatsApp'}
          </button>
          <p className="text-xs text-navy-600 text-center">
            You'll be redirected to WhatsApp with your order summary to confirm with our team — no online payment needed.
          </p>
        </form>

        {/* Order summary */}
        <div className="rounded-2xl border border-navy-900/10 bg-white p-6 h-fit">
          <h2 className="font-display font-semibold text-navy-950 mb-4">Order Summary</h2>
          <div className="divide-y divide-navy-900/10">
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between py-3 text-sm">
                <span className="text-navy-700">{item.name} × {item.qty}</span>
                <span className="font-medium text-navy-950">{formatPrice(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between pt-4 mt-2 border-t border-navy-900/10 font-display font-bold text-navy-950">
            <span>Total</span>
            <span>{formatPrice(totalAmount)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
