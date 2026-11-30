
import { FaBroom, FaArrowRight, FaBars } from "react-icons/fa";

function Navbar() {
  return (
    <header className="w-full bg-white">
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center text-white">
            <FaBroom size={19} />
          </div>

          <span className="text-2xl font-extrabold tracking-tight">
            fresh<span className="text-brand">nest.</span>
          </span>
        </a>

        {/* Navigation links */}
        <div className="hidden md:flex items-center gap-9 text-sm font-semibold text-gray-600">
          <a href="#home" className="hover:text-brand transition">Home</a>
          <a href="#services" className="hover:text-brand transition">Services</a>
          <a href="#about" className="hover:text-brand transition">About Us</a>
          <a href="#testimonials" className="hover:text-brand transition">Reviews</a>
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:flex items-center gap-3 bg-brand text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-brand-dark transition"
        >
          Get a Free Quote
          <FaArrowRight size={12} />
        </a>

        {/* Mobile menu icon */}
        <button className="md:hidden text-xl">
          <FaBars />
        </button>

      </nav>
    </header>
  );
}

export default Navbar;
