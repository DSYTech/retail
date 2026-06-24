import { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaTruck } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Catalogue', href: '#catalogue' },
    { name: 'Brands', href: '#brands' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <FaTruck className="text-red text-3xl" />
            <span className="text-white text-2xl font-bold">Welcome Tyre</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-red transition-colors duration-300 font-medium"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:+919876543210"
              className="bg-red text-white px-6 py-2 rounded-full font-semibold hover:bg-red/90 transition-colors duration-300"
            >
              Call Now
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white text-2xl"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-80 bg-black shadow-2xl md:hidden z-50"
          >
            <div className="flex flex-col h-full p-8">
              <button
                onClick={() => setIsOpen(false)}
                className="self-end text-white text-2xl mb-8"
              >
                <FaTimes />
              </button>
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-300 hover:text-red text-xl transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="tel:+919876543210"
                  className="bg-red text-white px-6 py-3 rounded-full font-semibold text-center hover:bg-red/90 transition-colors duration-300"
                >
                  Call Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
