
import {
  FaArrowRight,
  FaPhoneAlt,
  FaCheckCircle,
} from "react-icons/fa";

function CTABanner() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="relative overflow-hidden bg-brand rounded-[32px] px-8 py-16 md:px-16 md:py-20">

          {/* Decorative Circles */}
          <div className="absolute -right-20 -top-32 w-96 h-96 rounded-full border-[50px] border-white/10"></div>
          <div className="absolute -left-20 -bottom-40 w-80 h-80 rounded-full border-[40px] border-white/10"></div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">

            {/* Content */}
            <div className="max-w-2xl text-center lg:text-left">

              <span className="inline-flex items-center gap-2 bg-white/15 text-green-50 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <FaCheckCircle />
                Your Cleaner Space Starts Here
              </span>

              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                Ready for a home
                <br />
                that truly shines?
              </h2>

              <p className="text-green-100 leading-8 mt-6 max-w-lg mx-auto lg:mx-0">
                Let us handle the mess while you enjoy more
                of what matters. Book your first cleaning
                service today!
              </p>

            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-4 w-full sm:w-auto">

              <a
                href="#contact"
                className="flex items-center justify-center gap-3 bg-white text-brand px-8 py-5 rounded-full font-extrabold hover:bg-green-50 transition shadow-xl whitespace-nowrap"
              >
                Book Your Cleaning
                <FaArrowRight size={13} />
              </a>

              <a
                href="tel:+1234567890"
                className="flex items-center justify-center gap-3 border border-white/30 text-white px-8 py-5 rounded-full font-bold hover:bg-white/10 transition whitespace-nowrap"
              >
                <FaPhoneAlt size={14} />
                Call Us Today
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default CTABanner;
