
import {
  FaBroom,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaArrowRight,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#0B3020] text-white pt-20 pb-8">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Main Footer */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">

          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-brand flex items-center justify-center">
                <FaBroom size={20} />
              </div>

              <span className="text-2xl font-extrabold tracking-tight">
                fresh<span className="text-[#8BE2A9]">nest.</span>
              </span>
            </a>

            <p className="text-green-100/70 text-sm leading-7 max-w-xs">
              Creating cleaner, healthier and happier spaces
              through professional cleaning services you
              can trust.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-7">

              {[
                [FaFacebookF, "#"],
                [FaInstagram, "#"],
                [FaTwitter, "#"],
                [FaLinkedinIn, "#"],
              ].map(([Icon, link], index) => (
                <a
                  key={index}
                  href={link}
                  aria-label={`Social media ${index + 1}`}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand transition"
                >
                  <Icon size={15} />
                </a>
              ))}

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-7">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-green-100/70">
              <li><a href="#home" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition">Our Services</a></li>
              <li><a href="#testimonials" className="hover:text-white transition">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-7">
              Our Services
            </h3>

            <ul className="space-y-4 text-sm text-green-100/70">
              <li><a href="#services" className="hover:text-white transition">Home Cleaning</a></li>
              <li><a href="#services" className="hover:text-white transition">Office Cleaning</a></li>
              <li><a href="#services" className="hover:text-white transition">Deep Cleaning</a></li>
              <li><a href="#services" className="hover:text-white transition">Regular Maintenance</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-7">
              Get In Touch
            </h3>

            <ul className="space-y-5 text-sm text-green-100/70">

              <li className="flex gap-3 items-start">
                <FaMapMarkerAlt className="text-[#8BE2A9] mt-1" />
                <span>123 Green Street, New York, USA</span>
              </li>

              <li className="flex gap-3 items-center">
                <FaPhoneAlt className="text-[#8BE2A9]" />
                <span>+1 (234) 567-890</span>
              </li>

              <li className="flex gap-3 items-center">
                <FaEnvelope className="text-[#8BE2A9]" />
                <span>hello@freshnest.com</span>
              </li>

            </ul>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 mt-7 bg-brand px-5 py-3 rounded-full text-sm font-bold hover:bg-green-600 transition"
            >
              Get a Free Quote
              <FaArrowRight size={12} />
            </a>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-sm text-green-100/50 text-center">
            © {new Date().getFullYear()} FreshNest. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-green-100/50">
            <a href="#contact" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:text-white transition">
              Terms of Service
            </a>
          </div>

          <p className="text-xs text-green-100/50">
            Made with care for cleaner spaces.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
