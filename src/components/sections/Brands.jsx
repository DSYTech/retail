import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { brandsData } from '../../data/tyres';

const Brands = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="brands" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Popular Brands</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">We work with all major tyre brands</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {brandsData.map((brand, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center border border-white/20 hover:border-red/50 transition-all duration-300"
            >
              <span className="text-white font-bold text-xl text-center">{brand}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
