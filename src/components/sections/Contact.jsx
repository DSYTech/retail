import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-20 bg-lightGray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4">Get In Touch</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">We'd love to hear from you</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <a
              href="tel:+919876543210"
              className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-red/10 rounded-full flex items-center justify-center">
                <FaPhoneAlt className="text-red text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-black">Call Us</h3>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>
            </a>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                <FaWhatsapp className="text-green-600 text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-black">WhatsApp Us</h3>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>
            </a>

            <a
              href="mailto:info@welcometyre.com"
              className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                <FaEnvelope className="text-blue-600 text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-black">Email Us</h3>
                <p className="text-gray-600">info@welcometyre.com</p>
              </div>
            </a>

            <div className="flex items-start gap-4 bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mt-1">
                <FaMapMarkerAlt className="text-yellow-600 text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-black">Visit Us</h3>
                <p className="text-gray-600">123, Main Road, Maharashtra, India - 400001</p>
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
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Your Phone"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
                />
              </div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
              />
              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-red text-white py-4 rounded-xl font-semibold text-lg hover:bg-red/90 transition-colors duration-300"
              >
                <FaPaperPlane />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
