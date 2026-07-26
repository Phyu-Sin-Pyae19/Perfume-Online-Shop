import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";
import { motion } from "framer-motion";

export default function HeroComponent() {
  // Sample best seller data

  return (
    <section className="relative bg-gradient-to-br py-16 md:py-40 px-6 md:px-16 overflow-hidden">

         {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0">
        {/* Background Image */}
        <img
          src="/images/perfumebg3.jpg" // Replace with your image path
          alt="Perfume background"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100/70 via-rose-50/70 to-pink-100/70"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-rose-200 mix-blend-multiply filter blur-xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-pink-200 mix-blend-multiply filter blur-xl animate-float-delay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
        >
          Evoke Every Emotion with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-500">
            Fragrance
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-gray-600 mb-6"
        >
          Elevate your everyday moments with our luxurious fragrances that
          transform routine into a sensory journey of pleasure and luxury.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link
            to="/brands"
            className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 font-medium"
          >
            Brand List
          </Link>
          <Link
            to="/collection"
            className="flex items-center justify-center text-rose-600 hover:text-rose-800 transition-colors font-medium"
          >
            Perfume Collection <FiChevronRight className="ml-1" />
          </Link>
        </motion.div>
      </div>

      {/* Best Sellers Section */}
 
    </section>
  );
}