
import {
  FaCalendarAlt,
  FaClipboardCheck,
  FaSmile,
  FaArrowRight,
} from "react-icons/fa";

const steps = [
  {
    number: "01",
    icon: FaCalendarAlt,
    title: "Book Your Service",
    description:
      "Choose the cleaning service that suits your space and tell us what you need.",
  },
  {
    number: "02",
    icon: FaClipboardCheck,
    title: "Set Your Schedule",
    description:
      "Select a convenient date and time. We'll take care of the rest.",
  },
  {
    number: "03",
    icon: FaSmile,
    title: "Relax & Enjoy",
    description:
      "Our professionals arrive ready to make your space shine.",
  },
];

function HowItWorks() {
  return (
    <section className="py-24 bg-[#F7FBF8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">

          <div className="inline-flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-wider mb-5">
            <span className="w-8 h-[2px] bg-brand"></span>
            Simple Process
            <span className="w-8 h-[2px] bg-brand"></span>
          </div>

          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-ink leading-tight">
            A spotless space in
            <span className="text-brand"> 3 easy steps.</span>
          </h2>

          <p className="text-gray-500 leading-7 mt-5">
            Getting a professionally cleaned space has never
            been easier. Book with us and leave the hard work
            to our team.
          </p>

        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-10 relative">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative text-center">

                {/* Icon */}
                <div className="relative w-24 h-24 rounded-[28px] bg-white shadow-lg shadow-green-900/5 border border-green-50 mx-auto flex items-center justify-center text-brand mb-8 group">
                  <Icon size={34} />

                  <span className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-brand text-white text-xs font-extrabold flex items-center justify-center border-4 border-[#F7FBF8]">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl font-extrabold text-ink mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7 max-w-xs mx-auto">
                  {step.description}
                </p>

                {/* Connecting Arrow */}
                {index !== 2 && (
                  <div className="hidden md:flex absolute top-10 -right-6 text-green-300 items-center justify-center">
                    <FaArrowRight size={22} />
                  </div>
                )}

              </div>
            );
          })}

        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-brand text-white px-8 py-4 rounded-full font-bold hover:bg-brand-dark transition shadow-lg shadow-green-900/10"
          >
            Get Started Today
            <FaArrowRight size={13} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
