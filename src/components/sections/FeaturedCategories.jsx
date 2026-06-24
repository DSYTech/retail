import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaArrowRight } from 'react-icons/fa';

const FeaturedCategories = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories = [
    {
      id: 1,
      title: 'Truck Tyres',
      description: 'Popular sizes: 1000:20, 1100:20, 1200:20, 1200:24',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80'
    },
    {
      id: 2,
      title: 'JCB Tyres',
      description: 'Popular sizes: 900:16, 1400:24, 1400:25',
      image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&q=80'
    },
    {
      id: 3,
      title: 'Commercial Vehicle Tyres',
      description: 'For logistics, transport and fleet operators',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80'
    },
    {
      id: 4,
      title: 'Passenger Car Tyres',
      description: 'Affordable quality used tyres for personal vehicles',
      image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80'
    },
    {
      id: 5,
      title: 'Remoulded Tyres',
      description: 'Professionally remoulded tyres providing economical solutions',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80'
    }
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
          <h2 className="text-3xl sm:text-5xl font-bold text-black mb-4">Featured Categories</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Explore our comprehensive range of tyre categories</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="h-56 overflow-hidden">
                <motion.img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-black mb-2">{category.title}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <a
                  href="#catalogue"
                  className="inline-flex items-center gap-2 text-red font-semibold hover:gap-3 transition-all duration-300"
                >
                  Inquire Now
                  <FaArrowRight />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
