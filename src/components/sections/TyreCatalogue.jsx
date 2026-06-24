import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { tyresData, brandsData, categoriesData } from '../../data/tyres';
import { FaWhatsapp, FaSearch } from 'react-icons/fa';

const TyreCatalogue = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTyres = tyresData.filter(tyre => {
    const matchesBrand = selectedBrand === 'All' || tyre.brand === selectedBrand;
    const matchesCategory = selectedCategory === 'All' || tyre.category === selectedCategory;
    const matchesSearch = tyre.size.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tyre.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tyre.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesBrand && matchesCategory && matchesSearch;
  });

  return (
    <section id="catalogue" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4">Tyre Catalogue</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Find the perfect tyre for your heavy vehicle or car</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-lightGray rounded-2xl p-6 mb-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search by brand, size or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors"
              />
            </div>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors bg-white"
            >
              <option value="All">All Brands</option>
              {brandsData.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-red transition-colors bg-white"
            >
              {categoriesData.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTyres.map((tyre, index) => (
            <motion.div
              key={tyre.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="bg-red/10 text-red px-3 py-1 rounded-full text-sm font-semibold">
                  {tyre.category}
                </span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {tyre.availability}
                </span>
              </div>
              <div className="mb-4">
                <div className="text-2xl font-bold text-black mb-2">{tyre.brand} - {tyre.size}</div>
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="font-medium">Condition:</span>
                  <span className="text-green-600 font-semibold">{tyre.condition}</span>
                </div>
                <div className="text-gray-600 mt-1">
                  <span className="font-medium">Suitable for:</span> {tyre.suitableVehicle}
                </div>
              </div>
              <div className="text-2xl font-bold text-black mb-4">{tyre.price}</div>
              <a
                href={`https://wa.me/919876543210?text=Hi! I'm interested in ${tyre.brand} ${tyre.size} ${tyre.category} tyre`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors duration-300"
              >
                <FaWhatsapp />
                Inquire Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TyreCatalogue;
