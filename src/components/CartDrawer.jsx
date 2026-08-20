import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, totalAmount } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-navy-950/60 transition-opacity ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />

      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-navy-900/10 px-5 py-4">
          <h2 className="font-display text-lg font-semibold text-navy-950">Your Cart</h2>
          <button onClick={closeCart} className="text-navy-600 hover:text-navy-950" aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 && (
            <p className="text-sm text-navy-600 mt-8 text-center">Your cart is empty.</p>
          )}

          {items.map((item) => (
            <div key={item.productId} className="flex gap-3">
              <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg object-cover bg-navy-900 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-navy-950 line-clamp-2">{item.name}</p>
                <p className="text-sm text-navy-600 mt-1">{formatPrice(item.price)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => updateQty(item.productId, item.qty - 1)}
                    className="h-7 w-7 rounded-full border border-navy-900/20 text-navy-950 hover:bg-navy-900 hover:text-white"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.productId, item.qty + 1)}
                    className="h-7 w-7 rounded-full border border-navy-900/20 text-navy-950 hover:bg-navy-900 hover:text-white"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="ml-auto text-xs text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="border-t border-navy-900/10 px-5 py-4 space-y-3">
            <div className="flex items-center justify-between font-display font-semibold text-navy-950">
              <span>Subtotal</span>
              <span>{formatPrice(totalAmount)}</span>
            </div>
            <Link
              to="/checkout"
              onClick={closeCart}
              className="block w-full rounded-full bg-navy-950 py-3 text-center font-semibold text-white hover:bg-lime-400 hover:text-navy-950 transition-colors"
            >
              Checkout
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
