
import { useState } from "react";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <section id="contact" className="py-24 bg-[#F7FBF8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="max-w-2xl mb-14">

          <div className="flex items-center gap-2 text-brand font-bold text-sm uppercase tracking-wider mb-5">
            <span className="w-8 h-[2px] bg-brand"></span>
            Get In Touch
          </div>

          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-ink leading-tight">
            Let's make your space
            <span className="text-brand"> shine.</span>
          </h2>

          <p className="text-gray-500 leading-7 mt-5">
            Have questions or ready to book your cleaning?
            We'd love to hear from you. Send us a message!
          </p>

        </div>

        <div className="grid lg:grid-cols-5 gap-10">

          {/* Contact Information */}
          <div className="lg:col-span-2 bg-brand rounded-[32px] p-8 md:p-10 text-white relative overflow-hidden">

            <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full border-[35px] border-white/10"></div>

            <div className="relative z-10">

              <h3 className="font-heading text-2xl font-extrabold">
                Contact Information
              </h3>

              <p className="text-green-100 text-sm leading-7 mt-3 mb-10">
                We're here to help you get the clean space
                you deserve.
              </p>

              <div className="space-y-8">

                <div className="flex gap-4">
                  <FaPhoneAlt className="mt-1 text-green-200" />
                  <div>
                    <p className="font-bold">Phone Number</p>
                    <p className="text-green-100 text-sm mt-2">
                      +1 (234) 567-890
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <FaEnvelope className="mt-1 text-green-200" />
                  <div>
                    <p className="font-bold">Email Address</p>
                    <p className="text-green-100 text-sm mt-2">
                      hello@freshnest.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <FaMapMarkerAlt className="mt-1 text-green-200" />
                  <div>
                    <p className="font-bold">Our Location</p>
                    <p className="text-green-100 text-sm mt-2">
                      123 Green Street, New York, USA
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <FaClock className="mt-1 text-green-200" />
                  <div>
                    <p className="font-bold">Working Hours</p>
                    <p className="text-green-100 text-sm mt-2">
                      Mon - Sat: 8:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>

              </div>

              <div className="mt-12 pt-8 border-t border-white/20">
                <p className="text-sm text-green-100">
                  We typically respond within 24 hours.
                </p>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-white rounded-[32px] p-8 md:p-10 shadow-sm">

            <h3 className="font-heading text-2xl font-extrabold text-ink mb-2">
              Send Us a Message
            </h3>

            <p className="text-gray-500 text-sm mb-8">
              Fill in the details below and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-bold text-ink mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-[#F7FBF8] border border-gray-100 rounded-xl px-4 py-4 outline-none focus:border-brand transition text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-ink mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-[#F7FBF8] border border-gray-100 rounded-xl px-4 py-4 outline-none focus:border-brand transition text-sm"
                  />
                </div>

              </div>

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-bold text-ink mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+1 234 567 890"
                    className="w-full bg-[#F7FBF8] border border-gray-100 rounded-xl px-4 py-4 outline-none focus:border-brand transition text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-ink mb-2">
                    Cleaning Service
                  </label>
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="w-full bg-[#F7FBF8] border border-gray-100 rounded-xl px-4 py-4 outline-none focus:border-brand transition text-sm text-gray-500"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>Home Cleaning</option>
                    <option>Office Cleaning</option>
                    <option>Deep Cleaning</option>
                  </select>
                </div>

              </div>

              <div>
                <label className="block text-sm font-bold text-ink mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  placeholder="Tell us about your cleaning requirements..."
                  className="w-full bg-[#F7FBF8] border border-gray-100 rounded-xl px-4 py-4 outline-none focus:border-brand transition text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-brand text-white px-8 py-4 rounded-full font-bold hover:bg-brand-dark transition"
              >
                Send Message
                <FaArrowRight size={13} />
              </button>

              {submitted && (
                <p role="status" className="text-brand font-semibold text-sm">
                  Thank you! Your demo message has been submitted successfully.
                </p>
              )}

            </form>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
