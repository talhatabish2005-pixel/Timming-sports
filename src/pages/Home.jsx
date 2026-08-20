import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listCategories } from '../api/categories';
import Loader from '../components/Loader';
import BrandShowcase from '../components/BrandShowcase';

export default function Home() {
  const [categories, setCategories] = useState(null);

  useEffect(() => {
    listCategories().then(setCategories);
  }, []);

  return (
    <div>
      {/* Hero: shop by brand */}
      <BrandShowcase />

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">Shop by Category</h2>
          <Link to="/shop" className="text-sm font-semibold text-navy-700 hover:text-navy-950">
            View all →
          </Link>
        </div>

        {!categories ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/shop?category=${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl bg-navy-900 aspect-[4/3] flex items-end p-4 hover:shadow-lg transition-shadow"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 to-navy-900/20 group-hover:from-navy-950/95 transition-colors" />
                <span className="relative font-display font-semibold text-white">{cat.name}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid sm:grid-cols-3 gap-8">
        {[
          { title: 'Genuine Gear', desc: 'Quality-checked rackets, shoes and accessories for every playing level.' },
          { title: 'Fast WhatsApp Ordering', desc: 'Build your cart, check out in seconds, and confirm your order over WhatsApp.' },
          { title: 'Local & Responsive', desc: 'Real support from a team that plays the game too.' },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-navy-900/10 bg-white p-6">
            <h3 className="font-display font-semibold text-navy-950 mb-2">{item.title}</h3>
            <p className="text-sm text-navy-600">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
