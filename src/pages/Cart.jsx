import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function Cart() {
  const { items, updateQty, removeItem, totalAmount } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-navy-950">Your cart is empty</h1>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-navy-950 px-8 py-3 font-semibold text-white hover:bg-lime-400 hover:text-navy-950 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl font-bold text-navy-950 mb-8">Your Cart</h1>

      <div className="divide-y divide-navy-900/10 rounded-2xl border border-navy-900/10 bg-white">
        {items.map((item) => (
          <div key={item.productId} className="flex items-center gap-4 p-5">
            <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg object-cover bg-navy-900" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-navy-950">{item.name}</p>
              <p className="text-sm text-navy-600 mt-1">{formatPrice(item.price)} each</p>
            </div>
            <div className="flex items-center rounded-full border border-navy-900/20">
              <button onClick={() => updateQty(item.productId, item.qty - 1)} className="h-9 w-9 text-navy-950 hover:text-lime-500">−</button>
              <span className="w-8 text-center text-sm">{item.qty}</span>
              <button onClick={() => updateQty(item.productId, item.qty + 1)} className="h-9 w-9 text-navy-950 hover:text-lime-500">+</button>
            </div>
            <p className="w-24 text-right font-semibold text-navy-950">{formatPrice(item.price * item.qty)}</p>
            <button onClick={() => removeItem(item.productId)} className="text-sm text-red-500 hover:text-red-700">Remove</button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-end gap-4">
        <div className="flex items-center gap-4 text-lg">
          <span className="text-navy-600">Subtotal</span>
          <span className="font-display font-bold text-navy-950">{formatPrice(totalAmount)}</span>
        </div>
        <Link
          to="/checkout"
          className="rounded-full bg-navy-950 px-10 py-3 font-semibold text-white hover:bg-lime-400 hover:text-navy-950 transition-colors"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
