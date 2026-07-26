import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from 'react-icons/fa';

export default function FooterComponent() {
  return (
    <>
     <footer className="bg-rose-50 text-gray-700 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Description */}
          <div>
            <h2 className="text-2xl font-bold font-serif text-rose-600 mb-4">ScentHaven</h2>
            <p className="text-sm">
              ScentHaven is your destination for timeless fragrances that define your style. 
              Discover elegance, confidence, and beauty in every drop.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#shop" className="hover:text-rose-600">Shop</a></li>
              <li><a href="#about" className="hover:text-rose-600">About Us</a></li>
              <li><a href="#collection" className="hover:text-rose-600">Collections</a></li>
              <li><a href="#blog" className="hover:text-rose-600">Blog</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#faq" className="hover:text-rose-600">FAQ</a></li>
              <li><a href="#shipping" className="hover:text-rose-600">Shipping & Returns</a></li>
              <li><a href="#contact" className="hover:text-rose-600">Contact Us</a></li>
              <li><a href="#privacy" className="hover:text-rose-600">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Join Our Newsletter</h3>
            <p className="text-sm mb-4">Get exclusive offers & the latest perfume trends.</p>
            <form className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 w-full sm:w-auto flex-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
              <button
                type="submit"
                className="bg-rose-600 text-white px-4 py-2 rounded-md text-sm hover:bg-rose-700 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          {/* Social Media */}
          <div className="flex space-x-4 text-rose-600 mb-4 md:mb-0">
            <a href="#" aria-label="Facebook" className="hover:text-rose-800"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram" className="hover:text-rose-800"><FaInstagram /></a>
            <a href="#" aria-label="Twitter" className="hover:text-rose-800"><FaTwitter /></a>
            <a href="#" aria-label="Pinterest" className="hover:text-rose-800"><FaPinterestP /></a>
          </div>

          {/* Copyright */}
          <div className="text-gray-500">
            © {new Date().getFullYear()} ScentHaven. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}


