import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80"
                alt="Welcome Tyre Service"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-red text-white p-8 rounded-2xl shadow-xl"
            >
              <div className="text-5xl font-bold">15+</div>
              <div className="text-lg">Years of Trust</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-6">
              Why Choose Welcome Tyre Service?
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Welcome Tyre Service has built its reputation by supplying inspected second-hand tyres for truck owners, fleet operators, transport businesses, construction companies, JCB owners, and individual car owners.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Our commitment to affordability, reliability, and thorough quality inspection has made us the trusted choice for businesses and individuals alike in Maharashtra.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
