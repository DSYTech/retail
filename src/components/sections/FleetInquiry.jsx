import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaTruck, FaPaperPlane } from 'react-icons/fa';

const FleetInquiry = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-20 bg-lightGray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-6">Fleet & Bulk Orders</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Special solutions for transport companies, logistics companies, fleet operators, construction companies, and JCB contractors. Get exclusive bulk pricing and dedicated support.
            </p>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-red rounded-full flex items-center justify-center">
                <FaTruck className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-black">Special Business Rates</h3>
                <p className="text-gray-600">Exclusive discounts for fleet owners</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-xl"
          >
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Company Name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
                />
                <input
                  type="text"
                  placeholder="Contact Person"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Number of Vehicles"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
                />
                <input
                  type="text"
                  placeholder="Preferred Sizes"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
                />
              </div>
              <textarea
                placeholder="Tyre Requirement / Message"
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-red text-white py-4 rounded-xl font-semibold text-lg hover:bg-red/90 transition-all duration-300"
              >
                <FaPaperPlane />
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FleetInquiry;
