import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/format';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const outOfStock = product.stock <= 0;

  return (
    <div className="group relative flex flex-col rounded-2xl border border-navy-900/10 bg-white overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
      <Link to={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-navy-900">
        <img
          src={product.images?.[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {hasDiscount && (
          <span className="absolute top-3 left-3 rounded-full bg-lime-400 px-2.5 py-1 text-xs font-bold text-navy-950">
            SALE
          </span>
        )}
        {outOfStock && (
          <span className="absolute top-3 right-3 rounded-full bg-navy-950/80 px-2.5 py-1 text-xs font-semibold text-white">
            Out of stock
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {product.brand && (
          <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">{product.brand}</p>
        )}
        <Link to={`/product/${product.slug}`}>
          <h3 className="mt-1 font-display font-semibold text-navy-950 line-clamp-2">{product.name}</h3>
        </Link>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <div>
            {hasDiscount ? (
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-navy-950">{formatPrice(product.discountPrice)}</span>
                <span className="text-xs text-navy-600 line-through">{formatPrice(product.price)}</span>
              </div>
            ) : (
              <span className="font-bold text-navy-950">{formatPrice(product.price)}</span>
            )}
          </div>

          <button
            onClick={() => addItem(product)}
            disabled={outOfStock}
            className="rounded-full bg-navy-900 p-2.5 text-white hover:bg-lime-400 hover:text-navy-950 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label={`Add ${product.name} to cart`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
