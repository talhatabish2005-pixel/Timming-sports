import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct } from '../api/products';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

export default function ProductDetail() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [data, setData] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setData(null);
    setNotFound(false);
    setActiveImage(0);
    setQty(1);
    getProduct(slug)
      .then(setData)
      .catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-navy-950">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block text-lime-500 font-semibold">
          ← Back to shop
        </Link>
      </div>
    );
  }

  if (!data) return <Loader />;

  const { product, related } = data;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const outOfStock = product.stock <= 0;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <nav className="text-sm text-navy-600 mb-6">
        <Link to="/shop" className="hover:text-navy-950">Shop</Link>
        {product.category && (
          <>
            {' / '}
            <Link to={`/shop?category=${product.category.slug}`} className="hover:text-navy-950">
              {product.category.name}
            </Link>
          </>
        )}
        {' / '}
        <span className="text-navy-950">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Images */}
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-navy-900">
            <img src={product.images?.[activeImage]} alt={product.name} className="h-full w-full object-cover" />
          </div>
          {product.images?.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-16 rounded-lg overflow-hidden border-2 ${i === activeImage ? 'border-lime-400' : 'border-transparent'}`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          {product.brand && (
            <p className="text-sm font-semibold uppercase tracking-wide text-navy-600">{product.brand}</p>
          )}
          <h1 className="font-display text-3xl font-bold text-navy-950 mt-1">{product.name}</h1>

          <div className="mt-4 flex items-baseline gap-3">
            {hasDiscount ? (
              <>
                <span className="text-2xl font-bold text-navy-950">{formatPrice(product.discountPrice)}</span>
                <span className="text-lg text-navy-600 line-through">{formatPrice(product.price)}</span>
              </>
            ) : (
              <span className="text-2xl font-bold text-navy-950">{formatPrice(product.price)}</span>
            )}
          </div>

          <p className={`mt-2 text-sm font-medium ${outOfStock ? 'text-red-500' : 'text-emerald-600'}`}>
            {outOfStock ? 'Out of stock' : `In stock (${product.stock} available)`}
          </p>

          {product.description && (
            <p className="mt-6 text-navy-700 leading-relaxed">{product.description}</p>
          )}

          {product.specs && Object.keys(product.specs).length > 0 && (
            <div className="mt-6 rounded-xl border border-navy-900/10 divide-y divide-navy-900/10">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between px-4 py-2.5 text-sm">
                  <span className="text-navy-600">{key}</span>
                  <span className="text-navy-950 font-medium">{value}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-navy-900/20">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="h-11 w-11 text-navy-950 hover:text-lime-500"
              >
                −
              </button>
              <span className="w-8 text-center">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="h-11 w-11 text-navy-950 hover:text-lime-500"
              >
                +
              </button>
            </div>
            <button
              onClick={() => addItem(product, qty)}
              disabled={outOfStock}
              className="flex-1 rounded-full bg-navy-950 py-3 font-semibold text-white hover:bg-lime-400 hover:text-navy-950 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {outOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>

      {related?.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-navy-950 mb-6">You might also like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
