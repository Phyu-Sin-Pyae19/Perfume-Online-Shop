import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { PerfumeDetails } from "../model/PerfumeDetails";
import { getPerfumes } from "../service/PerfumeService";
import { FaArrowLeft, FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function PerfumeByBrandNameComponent() {
  const { brandName } = useParams();
  const [perfumes, setPerfumes] = useState<PerfumeDetails[]>([]);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const navigator = useNavigate();

  useEffect(() => {
    getPerfumes().then((res) => {
      const filtered = res.data.filter(
        (perfume: PerfumeDetails) =>
          perfume.brandName.toLowerCase() === brandName?.toLowerCase()
      );
      setPerfumes(filtered);
    });
  }, [brandName]);

  return (
    <section className="px-6 pt-24 pb-12 min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-8xl mx-auto">
        {/* Brand Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <motion.button
            whileHover={{ x: -5 }}
            onClick={() => navigator(-1)}
            className="self-start mb-8 px-6 py-3 bg-white rounded-full hover:bg-rose-100 transition flex items-center gap-3 shadow-sm border border-rose-100"
          >
            <FaArrowLeft className="text-rose-600" />
            <span className="text-gray-700 font-medium">All Brands</span>
          </motion.button>
          
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-4">
            {brandName} Collection
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Discover the signature scents from {brandName}'s luxury fragrance line
          </p>
        </motion.div>

        {/* Perfume Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {perfumes.map((item) => {
            const originalImage = `/images/perfumes/${item.imageUrl}`;
            const ingredientImage = `/images/perfumes/${brandName?.toLowerCase()}_i${item.id}.jpg`;
            const isHovered = hoveredId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative group"
              >
                {/* Perfume Card */}
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-gray-100">
                  {/* Image Container */}
                  <div className="relative overflow-hidden rounded-lg mb-4 flex-1">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={isHovered ? "ingredient" : "original"}
                        src={isHovered ? ingredientImage : originalImage}
                        alt={item.name}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full h-67 object-contain cursor-pointer transition duration-100 ease-in-out hover:scale-113"
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() =>
                          navigator(`/brands/${brandName?.toLowerCase()}/${item.id}`)
                        }
                      />
                    </AnimatePresence>

                    {/* Quick Actions */}
                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="p-2 bg-white rounded-full shadow-md hover:bg-rose-50">
                        <FaHeart className="text-rose-400" />
                      </button>
                      <button onClick={() => navigator(`/brands/${brandName?.toLowerCase()}/${item.id}`)}
                       className="p-2 bg-white rounded-full shadow-md hover:bg-rose-50">
                        <FaShoppingCart className="text-rose-400" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Product Info */}
                  <div className="mt-auto">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">{item.name}</h3>
                    
                    {/* Rating */}
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={`text-sm ${i < 4 ? 'text-amber-400' : 'text-gray-300'}`} 
                        />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">(36)</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-rose-600 font-medium text-lg">${item.price}</span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {item.volume}ml
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover Indicator */}
                {isHovered && (
                  <motion.div 
                    className="absolute inset-0 border-2 border-rose-300 rounded-2xl pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}