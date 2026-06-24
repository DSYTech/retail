import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCheckCircle, FaTruck, FaTractor, FaIndustry, FaHandshake, FaBuilding, FaSmile } from 'react-icons/fa';

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    { icon: FaCheckCircle, title: 'Quality Inspected Used Tyres', description: 'Every tyre undergoes rigorous quality checks' },
    { icon: FaTruck, title: 'Affordable Alternative to New Tyres', description: 'Save significantly without compromising quality' },
    { icon: FaTractor, title: 'Heavy Vehicle Specialists', description: 'Expertise in truck and JCB tyres' },
    { icon: FaTruck, title: 'Truck & JCB Tyre Experts', description: 'Deep knowledge of heavy vehicle requirements' },
    { icon: FaHandshake, title: 'Bulk Fleet Supply', description: 'Efficient bulk ordering for businesses' },
    { icon: FaIndustry, title: 'Reliable Remoulding Services', description: 'Professional tyre remoulding solutions' },
    { icon: FaBuilding, title: 'Trusted Local Business', description: '15+ years of service in Maharashtra' }
  ];

  return (
    <section className="py-20 bg-lightGray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4">Why Choose Us?</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">We are committed to providing the best tyre solutions for your business</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
            >
              <div className="w-20 h-20 bg-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <feature.icon className="text-red text-4xl" />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
