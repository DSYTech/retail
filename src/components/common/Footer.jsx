import { FaTruck, FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <FaTruck className="text-red text-3xl" />
              <span className="text-white text-2xl font-bold">Welcome Tyre</span>
            </div>
            <p className="text-gray-400 mb-6">
              Trusted supplier of quality used truck tyres, JCB tyres, commercial vehicle tyres, and remoulded tyres in Maharashtra.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-400 hover:bg-red hover:text-white transition-all duration-300">
                <FaFacebook />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-400 hover:bg-red hover:text-white transition-all duration-300">
                <FaInstagram />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-400 hover:bg-red hover:text-white transition-all duration-300">
                <FaTwitter />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-400 hover:bg-red hover:text-white transition-all duration-300">
                <FaYoutube />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-xl mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Catalogue', 'Brands', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-red transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-xl mb-6">Our Services</h3>
            <ul className="space-y-3">
              {['Used Truck Tyre Sales', 'Used JCB Tyre Sales', 'Used Commercial Vehicle Tyre Sales', 'Used Passenger Car Tyre Sales', 'Tyre Remoulding Services', 'Bulk Fleet Orders'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-gray-400 hover:text-red transition-colors duration-300">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-xl mb-6">Contact Info</h3>
            <ul className="space-y-3 text-gray-400">
              <li>123, Main Road</li>
              <li>Maharashtra, India - 400001</li>
              <li>Phone: +91 98765 43210</li>
              <li>Email: info@welcometyre.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} Welcome Tyre Service. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
