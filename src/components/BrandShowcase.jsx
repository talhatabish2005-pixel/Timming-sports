import { Link } from 'react-router-dom';

const brands = [
  {
    name: 'Timming Sports',
    tagline: 'Our house brand',
    blurb: 'Rackets, apparel, shuttlecocks and everything else we build in-house.',
    tags: ['Rackets', 'Squash', 'Apparel', 'Accessories'],
    href: '/shop?brand=Timming%20Sports',
    size: 'lg',
    surface: 'bg-gradient-to-br from-navy-900 via-navy-950 to-navy-950',
    ring: 'hover:shadow-[0_30px_60px_-15px_rgba(207,255,61,0.25)]',
    border: 'border-lime-400/25 hover:border-lime-400/60',
    badge: 'bg-lime-400 text-navy-950',
    cta: 'text-navy-950 bg-lime-400 group-hover:bg-white',
    watermark: 'text-lime-400/10',
  },
  {
    name: 'Karakal',
    tagline: 'Est. performance gear',
    blurb: 'Rackets, PU grips and squash equipment trusted on courts worldwide.',
    tags: ['Rackets', 'Grips', 'Squash'],
    href: '/shop?brand=Karakal',
    size: 'sm',
    surface: 'bg-gradient-to-br from-[#8C1D2B] via-[#6e1622] to-[#4a0f18]',
    ring: 'hover:shadow-[0_25px_50px_-15px_rgba(140,29,43,0.5)]',
    border: 'border-white/15 hover:border-white/40',
    badge: 'bg-white text-[#6e1622]',
    cta: 'text-[#6e1622] bg-white group-hover:bg-navy-950 group-hover:text-white',
    watermark: 'text-white/10',
  },
  {
    name: 'Guangi Sports',
    tagline: 'Reliable court essentials',
    blurb: 'Rackets, strings, shoes and shuttlecocks built for everyday play.',
    tags: ['Rackets', 'Squash', 'Shoes'],
    href: '/shop?brand=Guangi%20Sports',
    size: 'sm',
    surface: 'bg-gradient-to-br from-[#0E3D6B] via-[#0a2e50] to-[#081f38]',
    ring: 'hover:shadow-[0_25px_50px_-15px_rgba(14,61,107,0.5)]',
    border: 'border-[#FF8A1E]/25 hover:border-[#FF8A1E]/60',
    badge: 'bg-[#FF8A1E] text-navy-950',
    cta: 'text-navy-950 bg-[#FF8A1E] group-hover:bg-white',
    watermark: 'text-[#FF8A1E]/10',
  },
];

function RacketIcon({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <ellipse cx="32" cy="20" rx="16" ry="18" stroke="currentColor" strokeWidth="2.5" />
      <path d="M32 4v32M18 8l28 24M46 8L18 32M14 16l36 8M14 24l36-8" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <path d="M30 38l-4 22a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l-4-22" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

function BrandTile({ brand, className = '' }) {
  return (
    <Link
      to={brand.href}
      className={`brand-tile group relative flex flex-col justify-between overflow-hidden rounded-3xl border ${brand.border} ${brand.surface} ${brand.ring} shadow-xl p-6 sm:p-8 ${className}`}
    >
      {/* decorative watermark icon */}
      <RacketIcon
        className={`animate-soft-float pointer-events-none absolute -right-6 -bottom-8 h-40 w-40 sm:h-56 sm:w-56 ${brand.watermark}`}
      />

      {/* sheen sweep on hover */}
      <span className="sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100" />

      <div className="relative">
        <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${brand.badge}`}>
          {brand.tagline}
        </span>
        <h3 className="mt-4 font-display font-extrabold text-white leading-none text-3xl sm:text-4xl lg:text-5xl">
          {brand.name}
        </h3>
        <p className="mt-3 max-w-sm text-sm sm:text-base text-white/70">{brand.blurb}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {brand.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-white/20 px-2.5 py-1 text-xs font-medium text-white/80">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mt-8 flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${brand.cta}`}
        >
          Shop {brand.name}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export default function BrandShowcase() {
  const [timming, karakal, guangi] = brands;

  return (
    <section className="relative overflow-hidden bg-navy-950 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-25 [background:radial-gradient(circle_at_15%_10%,#CFFF3D,transparent_30%),radial-gradient(circle_at_85%_30%,#8C1D2B,transparent_35%),radial-gradient(circle_at_50%_90%,#0E3D6B,transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          <p className="inline-block rounded-full bg-lime-400/10 border border-lime-400/30 px-4 py-1 text-sm font-semibold text-lime-400">
            Pakistan's Badminton &amp; Squash Specialist
          </p>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Shop by <span className="text-lime-400">Brand</span>
          </h1>
          <p className="mt-4 text-white/70 text-lg">
            Pick a brand to browse its rackets, grips, squash gear and more — add anything
            straight to your cart.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:gap-6">
          <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <BrandTile brand={timming} className="min-h-[240px] sm:min-h-[280px]" />
          </div>

          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2">
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <BrandTile brand={karakal} className="min-h-[280px] sm:min-h-[320px] h-full" />
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <BrandTile brand={guangi} className="min-h-[280px] sm:min-h-[320px] h-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
