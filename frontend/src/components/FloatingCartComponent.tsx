// FloatingCart.tsx
import { useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartContext } from '../App';
import { FiShoppingCart } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function FloatingCart() {
  const {
    cartItems,
    lastAddedItem,
    shouldPulseCart,
    isCartVisible,
    setIsCartVisible,
  } = useContext(CartContext);

  const [showItemPreview, setShowItemPreview] = useState(false);

  useEffect(() => {
    if (lastAddedItem) {
      setShowItemPreview(true);
      const timer = setTimeout(() => setShowItemPreview(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [lastAddedItem]); // ✅ only watch lastAddedItem

  if (!isCartVisible) return null;

  return (
    <div className="fixed z-50 right-6 top-28">
      {/* Preview of Last Item */}
      <AnimatePresence>
        {showItemPreview && lastAddedItem && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="absolute -top-28 right-0 bg-white p-4 rounded-xl shadow-xl  w-56 backdrop-blur-sm "
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={`/images/perfumes/p${lastAddedItem.id}_${lastAddedItem.id}.jpg`}
                  alt={lastAddedItem.name}
                  className="w-12 h-12 object-cover rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/perfume-placeholder.jpg';
                  }}
                />
                <div className="absolute -bottom-2 -right-2 bg-rose-500 text-white rounded-full 
                w-5 h-5 flex items-center justify-center text-[10px] font-bold">
                  +1
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">
                  {lastAddedItem.name}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Icon */}
        <Link to="/cart">
        <motion.div
    className="bg-gradient-to-tr from-rose-400 to-purple-400 text-white rounded-full p-4 shadow-lg relative cursor-pointer"
    animate={{
      scale: [1, 1.15, 1],
      rotate: [0, 5, -5, 0]
    }}
    transition={{
      duration: 1.2,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut"
    }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => setIsCartVisible(true)}
  >
    <FiShoppingCart className="text-2xl" />
    {cartItems.length > 0 && (
      <motion.span
        className="absolute -top-2 -right-2 bg-white text-rose-500 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold border-2 border-rose-500"
        animate={{
          scale: shouldPulseCart ? [1, 1.8, 1] : 1,
          backgroundColor: shouldPulseCart ? ['#fff', '#fecdd3', '#fff'] : '#fff',
        }}
        transition={{ duration: 0.6 }}
      >
        {cartItems.reduce((total, item) => total + item.quantity, 0)} {/* ✅ fixed */}
      </motion.span>
    )}
  </motion.div>
  </Link>
    </div>
  );
}
