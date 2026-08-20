export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-lime-500">Our Story</p>
      <h1 className="font-display text-4xl font-bold text-navy-950 mt-2">About Timming Sports</h1>

      <div className="mt-8 space-y-5 text-navy-700 leading-relaxed">
        <p>
          Timming Sports was built by players, for players. We started out on local courts,
          frustrated by how hard it was to find genuine badminton gear at fair prices — so we
          decided to fix that ourselves.
        </p>
        <p>
          Today we carry a hand-picked range of rackets, shoes, strings, grips, shuttlecocks and
          accessories for every level, from weekend players to competitive tournament athletes.
          Every product on this site is chosen because we'd use it ourselves.
        </p>
        <p>
          Ordering is simple: build your cart, check out, and confirm your order directly with
          our team over WhatsApp — fast, personal, and hassle-free.
        </p>
      </div>

      <div className="mt-12 grid sm:grid-cols-3 gap-6">
        {[
          { stat: '8+', label: 'Product categories' },
          { stat: '100%', label: 'Genuine gear' },
          { stat: '7 days', label: 'A week support' },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-navy-900/10 bg-white p-6 text-center">
            <p className="font-display text-3xl font-extrabold text-navy-950">{item.stat}</p>
            <p className="text-sm text-navy-600 mt-1">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
