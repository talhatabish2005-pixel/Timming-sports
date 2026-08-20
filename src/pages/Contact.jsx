export default function Contact() {
  const whatsapp = import.meta.env.VITE_STORE_WHATSAPP_NUMBER;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-lime-500">Get In Touch</p>
      <h1 className="font-display text-4xl font-bold text-navy-950 mt-2">Contact Us</h1>
      <p className="mt-4 text-navy-600 max-w-xl">
        Have a question about a product, an order, or bulk pricing for a club or academy? Reach
        out — we usually reply within the hour.
      </p>

      <div className="mt-10 grid sm:grid-cols-2 gap-6">
        <a
          href={whatsapp ? `https://wa.me/${whatsapp}` : '#'}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-navy-900/10 bg-white p-6 hover:shadow-lg transition-shadow"
        >
          <h3 className="font-display font-semibold text-navy-950">WhatsApp</h3>
          <p className="text-navy-600 mt-1 text-sm">{whatsapp ? `+${whatsapp}` : 'Coming soon'}</p>
          <p className="text-lime-500 text-sm font-semibold mt-3">Chat with us →</p>
        </a>

        <div className="rounded-2xl border border-navy-900/10 bg-white p-6">
          <h3 className="font-display font-semibold text-navy-950">Store Hours</h3>
          <p className="text-navy-600 mt-1 text-sm">Monday – Saturday, 10am – 8pm</p>
          <p className="text-navy-600 text-sm">Closed on Sundays</p>
        </div>

        <div className="rounded-2xl border border-navy-900/10 bg-white p-6 sm:col-span-2">
          <h3 className="font-display font-semibold text-navy-950">Visit Us</h3>
          <p className="text-navy-600 mt-1 text-sm">
            Store address coming soon — message us on WhatsApp for directions.
          </p>
        </div>
      </div>
    </div>
  );
}
