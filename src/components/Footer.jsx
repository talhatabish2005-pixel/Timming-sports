import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Footer() {
  const whatsapp = import.meta.env.VITE_STORE_WHATSAPP_NUMBER;

  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        <div>
          <div className="mb-3">
            <span className="inline-flex items-center rounded-lg bg-white px-2.5 py-1.5">
              <img src={logo} alt="Timming Sports" className="h-10 w-auto" />
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Your local badminton specialist — rackets, shoes, strings, grips, shuttlecocks and
            everything you need to play your best game.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-3">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop" className="hover:text-lime-400">All Products</Link></li>
            <li><Link to="/shop?category=rackets" className="hover:text-lime-400">Rackets</Link></li>
            <li><Link to="/shop?category=squash" className="hover:text-lime-400">Squash</Link></li>
            <li><Link to="/shop?category=shoes" className="hover:text-lime-400">Shoes</Link></li>
            <li><Link to="/shop?category=shuttlecocks" className="hover:text-lime-400">Shuttlecocks</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-3">Brands</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop?brand=Timming%20Sports" className="hover:text-lime-400">Timming Sports</Link></li>
            <li><Link to="/shop?brand=Karakal" className="hover:text-lime-400">Karakal</Link></li>
            <li><Link to="/shop?brand=Guangi%20Sports" className="hover:text-lime-400">Guangi Sports</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-lime-400">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-lime-400">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-3">Get in touch</h4>
          <ul className="space-y-2 text-sm">
            {whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-lime-400"
                >
                  WhatsApp: +{whatsapp}
                </a>
              </li>
            )}
            <li>Mon–Sat, 10am – 8pm</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Timming Sports. All rights reserved.
      </div>
    </footer>
  );
}
