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
      <section className="relative overflow-hidden bg-[#f7f8fa] py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background:radial-gradient(circle_at_90%_10%,#0B1F3A,transparent_35%),radial-gradient(circle_at_5%_90%,#CFFF3D,transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in-up flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="inline-block rounded-full bg-navy-950/5 border border-navy-950/10 px-4 py-1 text-sm font-semibold text-navy-700">
                Browse the range
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold text-navy-950">
                Shop by <span className="text-lime-500">Category</span>
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-navy-950/15 px-5 py-2.5 text-sm font-bold text-navy-950 hover:bg-lime-400 hover:text-navy-950 hover:border-lime-400 transition-colors"
            >
              View all
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {!categories ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {categories.map((cat, i) => (
                <Link
                  key={cat._id}
                  to={`/shop?category=${cat.slug}`}
                  className="category-tile animate-fade-in-up group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-white/10 hover:border-lime-400/60 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 aspect-[4/3] p-4"
                  style={{ animationDelay: `${0.08 * i}s` }}
                >
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-70 scale-105 group-hover:scale-110 group-hover:opacity-85 transition-transform duration-500"
                    />
                  ) : (
                    <CategoryIcon className="animate-soft-float pointer-events-none absolute -right-4 -bottom-4 h-24 w-24 text-lime-400/10 group-hover:text-lime-400/20 transition-colors" />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/30 to-transparent group-hover:from-navy-950/90" />

                  <span className="category-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100" />

                  <div className="relative flex items-end justify-between gap-2">
                    <span className="font-display font-bold text-white leading-tight">{cat.name}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime-400 text-navy-950 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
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

function CategoryIcon({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <ellipse cx="32" cy="20" rx="16" ry="18" stroke="currentColor" strokeWidth="2.5" />
      <path d="M32 4v32M18 8l28 24M46 8L18 32M14 16l36 8M14 24l36-8" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <path d="M30 38l-4 22a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l-4-22" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}
