
import { FaStar, FaQuoteRight, FaCheckCircle } from "react-icons/fa";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Homeowner",
    image: "https://i.pravatar.cc/150?img=47",
    review:
      "FreshNest has completely changed how I manage my home. The team is incredibly professional, punctual, and thorough. My home has never looked this good!",
  },
  {
    name: "James Anderson",
    role: "Business Owner",
    image: "https://i.pravatar.cc/150?img=12",
    review:
      "We use FreshNest for our office cleaning, and the results are always excellent. Their attention to detail and reliability make them stand out.",
  },
  {
    name: "Emily Parker",
    role: "Regular Customer",
    image: "https://i.pravatar.cc/150?img=44",
    review:
      "Booking was so easy, and the cleaning quality exceeded my expectations. The staff are friendly and genuinely care about their work.",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">

          <div className="inline-flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-wider mb-5">
            <span className="w-8 h-[2px] bg-brand"></span>
            Customer Stories
            <span className="w-8 h-[2px] bg-brand"></span>
          </div>

          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-ink leading-tight">
            Don't just take
            <span className="text-brand"> our word for it.</span>
          </h2>

          <p className="text-gray-500 leading-7 mt-5">
            Our customers are at the heart of everything we do.
            Here's what they have to say about their experience.
          </p>

        </div>

        {/* Rating Summary */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mb-14 bg-[#F7FBF8] rounded-2xl py-6 px-8">

          <div className="text-center sm:text-left">
            <h3 className="font-heading text-4xl font-extrabold text-ink">
              4.9/5
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Based on customer feedback
            </p>
          </div>

          <div className="hidden sm:block w-px h-14 bg-gray-200"></div>

          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-1 text-yellow-400 text-lg">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar key={star} />
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Excellent Customer Experience
            </p>
          </div>

        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="group border border-gray-100 rounded-3xl p-8 hover:shadow-2xl hover:shadow-green-900/5 hover:-translate-y-2 transition-all duration-300"
            >

              {/* Top */}
              <div className="flex items-center justify-between mb-7">

                <div className="flex gap-1 text-yellow-400 text-sm">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} />
                  ))}
                </div>

                <FaQuoteRight className="text-green-100 text-3xl group-hover:text-green-200 transition" />

              </div>

              {/* Review */}
              <p className="text-gray-600 leading-8 text-[15px] mb-9">
                "{item.review}"
              </p>

              {/* Customer */}
              <div className="flex items-center gap-4 border-t border-gray-100 pt-6">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div className="flex-1">
                  <h4 className="font-bold text-ink text-sm">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {item.role}
                  </p>
                </div>

                <FaCheckCircle className="text-brand" title="Verified customer" />

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;
