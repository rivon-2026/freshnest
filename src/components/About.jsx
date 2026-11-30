
import {
  FaCheckCircle,
  FaLeaf,
  FaShieldAlt,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";

function About() {
  return (
    <section id="about" className="py-24 bg-[#F7FBF8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}
          <div className="relative">

            <div className="relative rounded-[32px] overflow-hidden h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac"
                alt="Professional cleaning service"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Experience Card */}
            <div className="absolute -bottom-8 -right-5 md:right-[-25px] bg-brand text-white rounded-2xl p-7 shadow-xl">
              <p className="text-5xl font-extrabold font-heading">
                10+
              </p>
              <p className="text-sm font-semibold mt-2 text-green-100">
                Years of Experience
              </p>
            </div>

            {/* Decorative Circle */}
            <div className="absolute -top-5 -left-5 w-24 h-24 border-[12px] border-green-200 rounded-full -z-0"></div>

          </div>

          {/* Right Content */}
          <div className="pt-5 lg:pt-0">

            <div className="flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-wider mb-5">
              <span className="w-8 h-[2px] bg-brand"></span>
              About FreshNest
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-ink leading-tight tracking-tight">
              More than cleaning.
              <span className="text-brand block">
                We care about your space.
              </span>
            </h2>

            <p className="text-gray-500 leading-8 mt-6">
              At FreshNest, we believe a clean space creates
              a better life. Our mission is to make everyday
              living easier by delivering reliable, detailed,
              and professional cleaning services.
            </p>

            <p className="text-gray-500 leading-8 mt-4">
              From your home to your workplace, our dedicated
              team treats every space with care and attention
              to detail.
            </p>

            {/* Benefits */}
            <div className="grid sm:grid-cols-2 gap-6 mt-9">

              <div className="flex gap-3">
                <div className="text-brand mt-1">
                  <FaCheckCircle size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-ink">
                    Trusted Professionals
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Trained and reliable cleaning team.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="text-brand mt-1">
                  <FaLeaf size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-ink">
                    Eco-Friendly Care
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Thoughtful cleaning solutions.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="text-brand mt-1">
                  <FaShieldAlt size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-ink">
                    Quality Guaranteed
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Attention to every little detail.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="text-brand mt-1">
                  <FaUsers size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-ink">
                    Customer First
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Your satisfaction comes first.
                  </p>
                </div>
              </div>

            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-brand text-white px-7 py-4 rounded-full font-bold mt-10 hover:bg-brand-dark transition"
            >
              Learn More About Us
              <FaArrowRight size={13} />
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
