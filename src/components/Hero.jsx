
import {
  FaArrowRight,
  FaCheck,
  FaStar,
  FaPlay,
} from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="bg-[#F7FBF8] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-20">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
          <div>

            <div className="inline-flex items-center gap-2 bg-white border border-green-100 rounded-full px-4 py-2 mb-7 shadow-sm">
              <span className="w-2 h-2 bg-brand rounded-full"></span>
              <span className="text-sm font-semibold text-brand">
                Professional Cleaning Services
              </span>
            </div>

            <h1 className="font-heading text-5xl md:text-6xl lg:text-[68px] leading-[1.1] font-extrabold tracking-tight text-ink">
              A cleaner home,
              <span className="text-brand block">
                a happier life.
              </span>
            </h1>

            <p className="text-gray-500 text-lg leading-8 mt-7 max-w-lg">
              Enjoy a spotless home without lifting a finger.
              Our professional cleaning team makes every corner
              shine, so you can focus on what matters most.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-9">

              <a
                href="#contact"
                className="flex items-center gap-3 bg-brand hover:bg-brand-dark text-white px-7 py-4 rounded-full font-bold transition shadow-lg shadow-green-900/10"
              >
                Book a Cleaning
                <FaArrowRight size={13} />
              </a>

              <a
                href="#services"
                className="flex items-center gap-3 text-ink font-bold px-4 py-4 hover:text-brand transition"
              >
                <span className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 bg-white">
                  <FaPlay size={11} />
                </span>
                Explore Services
              </a>

            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-7 mt-12 pt-8 border-t border-gray-200">

              <div>
                <div className="flex items-center gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} size={13} />
                  ))}
                </div>
                <p className="text-sm font-bold mt-2 text-ink">
                  4.9/5 Customer Rating
                </p>
              </div>

              <div className="w-px h-12 bg-gray-200"></div>

              <div>
                <p className="text-2xl font-extrabold text-ink">
                  2,500+
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Happy Customers
                </p>
              </div>

            </div>
          </div>

          {/* Right Image */}
          <div className="relative">

            <div className="absolute -top-8 -right-8 w-40 h-40 bg-green-200/50 rounded-full blur-3xl"></div>

            <div className="relative rounded-[32px] overflow-hidden h-[480px] shadow-2xl shadow-green-900/10">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952"
                alt="Professional home cleaning"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-7 -left-7 bg-white rounded-2xl shadow-xl p-5 max-w-[245px]">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-brand-light flex items-center justify-center text-brand">
                  <FaCheck size={20} />
                </div>

                <div>
                  <p className="font-extrabold text-ink">
                    100% Trusted
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Quality cleaning service
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
