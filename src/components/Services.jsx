
import {
  FaHome,
  FaBuilding,
  FaBroom,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    id: "01",
    title: "Home Cleaning",
    description:
      "Keep your home fresh, tidy, and spotless with our trusted professional home cleaning team.",
    icon: FaHome,
    features: ["Bedroom & Living Areas", "Kitchen Cleaning", "Bathroom Cleaning"],
  },
  {
    id: "02",
    title: "Office Cleaning",
    description:
      "Create a healthier and more productive workspace with our reliable office cleaning services.",
    icon: FaBuilding,
    features: ["Workspace Cleaning", "Floor & Carpet Care", "Sanitization"],
  },
  {
    id: "03",
    title: "Deep Cleaning",
    description:
      "A detailed top-to-bottom cleaning service that reaches every corner of your space.",
    icon: FaBroom,
    features: ["Hard-to-Reach Areas", "Deep Surface Cleaning", "Detailed Dusting"],
  },
];

function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">

          <div>
            <div className="flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-wider mb-4">
              <span className="w-8 h-[2px] bg-brand"></span>
              What We Offer
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-ink tracking-tight max-w-xl">
              Cleaning services for
              <span className="text-brand"> every space.</span>
            </h2>
          </div>

          <p className="text-gray-500 leading-7 max-w-md">
            From everyday home maintenance to detailed deep
            cleaning, we've got everything covered.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="group border border-gray-100 rounded-3xl p-8 hover:border-green-200 hover:shadow-2xl hover:shadow-green-900/5 transition-all duration-300 hover:-translate-y-2"
              >

                {/* Card Top */}
                <div className="flex items-center justify-between mb-9">

                  <div className="w-16 h-16 rounded-2xl bg-brand-light text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-all duration-300">
                    <Icon size={27} />
                  </div>

                  <span className="text-4xl font-extrabold text-gray-100 group-hover:text-green-100 transition">
                    {service.id}
                  </span>

                </div>

                {/* Content */}
                <h3 className="font-heading text-2xl font-extrabold text-ink mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-500 leading-7 text-[15px] mb-7">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm font-medium text-gray-600"
                    >
                      <span className="w-5 h-5 rounded-full bg-brand-light text-brand flex items-center justify-center text-xs">
                        ✓
                      </span>
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Link */}
                <a
                  href="#contact"
                  className="flex items-center justify-between border-t border-gray-100 pt-6 text-brand font-bold text-sm"
                >
                  Explore Service

                  <span className="w-9 h-9 rounded-full bg-brand-light flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-all">
                    <FaArrowRight size={12} />
                  </span>
                </a>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Services;
