import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { listProducts } from '../api/products';
import { listCategories } from '../api/categories';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const BRANDS = ['Timming Sports', 'Karakal', 'Guangi Sports'];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get('category') || '';
  const brand = searchParams.get('brand') || '';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'newest';

  useEffect(() => {
    listCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    listProducts({ category: category || undefined, brand: brand || undefined, search: search || undefined, sort })
      .then(setResult)
      .finally(() => setLoading(false));
  }, [category, brand, search, sort]);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        {brand ? (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-lime-500">Brand</p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-3xl font-bold text-navy-950">{brand}</h1>
              <button
                onClick={() => updateParam('brand', '')}
                className="text-xs font-semibold rounded-full border border-navy-900/15 px-3 py-1 text-navy-600 hover:text-navy-950 hover:border-navy-900/30 transition-colors"
              >
                Clear brand ✕
              </button>
            </div>
            <p className="text-navy-600 mt-1">All {brand} rackets, grips, squash gear and more, in one place.</p>
          </>
        ) : (
          <>
            <h1 className="font-display text-3xl font-bold text-navy-950">Shop</h1>
            <p className="text-navy-600 mt-1">Rackets, shoes, strings, grips and everything in between.</p>
          </>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar filters */}
        <aside className="lg:w-64 flex-shrink-0 space-y-6">
          <div>
            <input
              type="search"
              placeholder="Search products…"
              defaultValue={search}
              onKeyDown={(e) => {
                if (e.key === 'Enter') updateParam('search', e.currentTarget.value);
              }}
              onBlur={(e) => updateParam('search', e.currentTarget.value)}
              className="w-full rounded-lg border border-navy-900/15 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400"
            />
          </div>

          <div>
            <h3 className="font-display font-semibold text-navy-950 mb-3">Brands</h3>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => updateParam('brand', '')}
                  className={`text-sm w-full text-left py-1.5 ${!brand ? 'text-lime-500 font-semibold' : 'text-navy-600 hover:text-navy-950'}`}
                >
                  All Brands
                </button>
              </li>
              {BRANDS.map((b) => (
                <li key={b}>
                  <button
                    onClick={() => updateParam('brand', b)}
                    className={`text-sm w-full text-left py-1.5 ${brand === b ? 'text-lime-500 font-semibold' : 'text-navy-600 hover:text-navy-950'}`}
                  >
                    {b}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-navy-950 mb-3">Categories</h3>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => updateParam('category', '')}
                  className={`text-sm w-full text-left py-1.5 ${!category ? 'text-lime-500 font-semibold' : 'text-navy-600 hover:text-navy-950'}`}
                >
                  All Products
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat._id}>
                  <button
                    onClick={() => updateParam('category', cat.slug)}
                    className={`text-sm w-full text-left py-1.5 ${category === cat.slug ? 'text-lime-500 font-semibold' : 'text-navy-600 hover:text-navy-950'}`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-navy-600">
              {loading ? 'Loading…' : `${result?.total ?? 0} product${result?.total === 1 ? '' : 's'}`}
            </p>
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="rounded-lg border border-navy-900/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>

          {loading ? (
            <Loader />
          ) : result?.items?.length === 0 ? (
            <p className="text-navy-600 py-16 text-center">No products found. Try a different search, brand or category.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {result.items.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
