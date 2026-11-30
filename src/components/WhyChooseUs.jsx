
import {
  FaUserShield,
  FaClock,
  FaLeaf,
  FaAward,
  FaArrowRight,
} from "react-icons/fa";

const features = [
  {
    icon: FaUserShield,
    title: "Trusted Professionals",
    description:
      "Our experienced and carefully trained team treats your space with care and respect.",
  },
  {
    icon: FaClock,
    title: "On-Time Service",
    description:
      "We value your time. Our team arrives as scheduled and completes every job efficiently.",
  },
  {
    icon: FaLeaf,
    title: "Eco-Friendly Products",
    description:
      "We use thoughtfully selected cleaning products for a fresher and healthier environment.",
  },
  {
    icon: FaAward,
    title: "Quality Guaranteed",
    description:
      "We pay attention to every detail to deliver cleaning results you can feel good about.",
  },
];

function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">

          <div className="inline-flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-wider mb-5">
            <span className="w-8 h-[2px] bg-brand"></span>
            Why Choose FreshNest
            <span className="w-8 h-[2px] bg-brand"></span>
          </div>

          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-ink leading-tight">
            The difference is in
            <span className="text-brand"> every detail.</span>
          </h2>

          <p className="text-gray-500 leading-7 mt-5">
            We go beyond ordinary cleaning to give you a
            service experience built around trust, quality,
            and convenience.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group p-8 rounded-3xl bg-[#F7FBF8] border border-transparent hover:border-green-200 hover:bg-white hover:shadow-xl hover:shadow-green-900/5 transition-all duration-300"
              >

                <div className="w-14 h-14 rounded-2xl bg-white text-brand flex items-center justify-center shadow-sm group-hover:bg-brand group-hover:text-white transition-all duration-300">
                  <Icon size={24} />
                </div>

                <div className="text-xs font-bold text-gray-300 mt-8 mb-3">
                  0{index + 1}
                </div>

                <h3 className="font-heading text-xl font-extrabold text-ink mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>

        {/* Statistics Banner */}
        <div className="mt-20 bg-brand rounded-[32px] px-8 py-12 md:px-14 md:py-14 relative overflow-hidden">

          <div className="absolute -right-20 -top-32 w-80 h-80 rounded-full border-[45px] border-white/10"></div>

          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">

            {[
              ["2,500+", "Happy Customers"],
              ["10+", "Years Experience"],
              ["50+", "Cleaning Experts"],
              ["98%", "Satisfaction Rate"],
            ].map(([number, label]) => (
              <div key={label}>
                <h3 className="text-4xl md:text-5xl font-extrabold font-heading text-white">
                  {number}
                </h3>
                <p className="text-green-100 text-sm font-medium mt-3">
                  {label}
                </p>
              </div>
            ))}

          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">
          <p className="text-gray-500 font-medium">
            Ready to experience the FreshNest difference?
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-brand font-bold hover:gap-5 transition-all"
          >
            Book Your Cleaning
            <FaArrowRight size={13} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
