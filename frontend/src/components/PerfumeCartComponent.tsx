// src/components/PerfumeCartComponent.tsx
import { useContext } from "react";
import { CartContext } from "../App";
import { motion, AnimatePresence } from "framer-motion";
import { FiShoppingCart, FiTrash2, FiPlus, FiMinus } from "react-icons/fi";

export default function PerfumeCartComponent() {
  const { cartItems, incrementQuantity, decrementQuantity, removeFromCart } = useContext(CartContext);
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  console.log("Cart Items:", cartItems);

  return (
    <div className="pt-24 px-4 md:px-12 lg:px-24 min-h-screen bg-gradient-to-b from-rose-50 to-white">
      {/* Luxurious Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center bg-rose-100/80 p-3 rounded-full mb-4">
          <FiShoppingCart className="text-rose-600 text-2xl" />
        </div>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-2">
          Your Fragrance Collection
        </h2>
        <p className="text-gray-500 font-light">
          {cartItems.length === 0 
            ? "Your luxury selection awaits" 
            : `Curated selection (${cartItems.length} item${cartItems.length > 1 ? 's' : ''})`}
        </p>
      </motion.div>

      <AnimatePresence>
        {/* Empty Cart State */}
        {cartItems.length === 0 ? (
          <motion.div
            key="empty-cart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center py-16"
          >
            <div className="relative w-64 h-64 mb-8">
              <div className="absolute inset-0 bg-rose-100 rounded-full blur-xl opacity-60"></div>
              <img
                src="/images/empty-cart.jpg"
                alt="Empty Cart"
                className="relative z-10 w-full h-full object-contain opacity-90"
              />
              <p className="text-gray-500 text-lg max-w-md text-center font-light">
              Your fragrance journey hasn't begun yet. 
            </p>
            </div>        
          </motion.div>
        ) : (
          /* Luxury Cart Items */
          <div className="max-w-4xl mx-auto">
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              className="space-y-6"
            >
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.li
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ type: "spring", damping: 25 }}
                    className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all p-6 flex items-start gap-6 border border-rose-50 relative overflow-hidden"
                  >
                    {/* Luxury Background Accent */}
                    <div className="absolute -left-1 top-0 h-full w-1 bg-gradient-to-b from-rose-400 to-rose-600 rounded-full"></div>

                    {/* Perfume Image with Glow Effect */}
                    <div className="relative flex-shrink-0">
                      <div className="absolute -inset-2 bg-rose-200/30 rounded-xl blur-md"></div>
                      <img
                        src={`/images/perfumes/p${item.id}_${item.id}.jpg`}
                        alt={item.name}
                        className="relative z-10 w-28 h-28 object-cover rounded-xl shadow-inner border border-rose-100"
                        onError={(e) => {
                          e.currentTarget.src = "/images/notfound.jpg";
                        }}
                      />
                    </div>

                    {/* Perfume Details */}
                    <div className="flex-1">
                      <h3 className="text-xl font-serif font-semibold text-gray-800 mb-1">
                        {item.name}
                      </h3>
                      <p className="text-gray-600 font-light mb-3">
                        <span className="font-medium text-rose-600">
                          ${item.price.toFixed(2)}
                        </span>
                      </p>

                      {/* Premium Quantity Controls */}
                      <div className="flex items-center gap-3 mt-4">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => decrementQuantity(item)}
                          className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-full transition-all"
                        >
                          <FiMinus className="w-4 h-4" />
                        </motion.button>
                        <span className="w-8 text-center font-medium text-gray-700">
                          {item.quantity}
                        </span>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => incrementQuantity(item)}
                          className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-full transition-all"
                        >
                          <FiPlus className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>

                    {/* Elegant Remove Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeFromCart(item)}
                      className="text-gray-300 hover:text-rose-500 transition-colors p-2"
                      title="Remove item"
                    >
                      <FiTrash2 className="w-5 h-5" />
                    </motion.button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>

            {/* Luxury Summary Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-12 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-rose-50 shadow-sm"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-serif font-semibold text-gray-800">
                  Order Summary
                </h3>
                <div className="text-right">
                  <p className="text-gray-500 text-sm">Total</p>
                  <p className="text-2xl font-bold text-rose-600">
                    ${totalPrice.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-rose-100">
                <motion.button
                  whileHover={{ 
                    scale: 1.01,
                    boxShadow: "0px 5px 15px rgba(225, 29, 72, 0.2)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-rose-300 hover:bg-rose-500 text-white rounded-xl font-medium shadow-lg hover:shadow-rose-300/50 transition-all flex items-center justify-center gap-2"
                >
                  <span>Confirm Perfume Order</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}