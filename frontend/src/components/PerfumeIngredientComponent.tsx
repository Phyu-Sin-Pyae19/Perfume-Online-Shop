import { useNavigate, useParams } from "react-router-dom";
import { perfumeIngredients, type PerfumeDetails } from "../model/PerfumeDetails";
import { useEffect, useState, useContext } from "react";
import { getPerfumes } from "../service/PerfumeService";
import { CartContext } from "../App"; 
import {  FaShoppingCart, FaHeart, FaStar } from "react-icons/fa";
import { useUser } from "../context/UserContext";
import { motion, AnimatePresence } from "framer-motion";

export default function PerfumeIngredientComponent() {
  const { brandName, id } = useParams<{ brandName: string; id: string }>();
  const [perfume, setPerfume] = useState<PerfumeDetails | null>(null);
  const [validImages, setValidImages] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { addToCart, setIsCartVisible } = useContext(CartContext);
  const { username } = useUser();
  const navigator = useNavigate();

  const imageExists = (src: string): Promise<boolean> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = src;
    });
  };

  useEffect(() => {
    if (brandName && id) {
      getPerfumes().then((res) => {
        const found = res.data.find(
          (p: PerfumeDetails) =>
            p.id === parseInt(id) &&
            p.brandName.toLowerCase() === brandName.toLowerCase()
        );
        setPerfume(found || null);
      });

      const base = `/images/perfumes/p${id}`;
      const tryImages = Array.from({ length: 33 }, (_, i) => `${base}_${i + 1}.jpg`);
      (async () => {
        const filtered: string[] = [];
        for (const img of tryImages) {
          const exists = await imageExists(img);
          if (exists) filtered.push(img);
        }
        setValidImages(filtered);
      })();
    }
  }, [brandName, id]);

  const handleBuyPerfume = () => {
    if (!username) {
      alert("Please log in to buy perfume");
      navigator("/login");                      
      return;
    }
    if (!perfume) return;
    addToCart({
      id: perfume.id,
      name: perfume.name,
      brandName: perfume.brandName,
      imageUrl: perfume.imageUrl,
      price: perfume.price,
      quantity: 1,
      isInput: false
    });
    setIsCartVisible(true);
  };

  if (!brandName || !id) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-rose-50 to-white">
        <div className="text-center text-red-500 p-8 bg-white rounded-xl shadow-lg">
          Invalid product information
        </div>
      </div>
    );
  }

  const imageSrc = `/images/perfumes/${brandName.toLowerCase()}_i${id}.jpg`;
  const key = `${brandName}_i${id}`;
  const ingredients = perfumeIngredients[key];

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-b from-rose-50 to-white"
    >
      {/* Navigation Header */}

      {/* Ingredient Hero Section */}
      <div className="relative w-full h-[70vh] max-h-[800px] overflow-hidden my-8">
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
        <img
          src={imageSrc}
          alt="Ingredient"
          className="w-full h-full object-cover object-center"        
        />
        <div className="absolute bottom-0 left-0 right-0 z-20 p-8 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white mb-2"
          >
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-rose-200"
          >
            
          </motion.p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 pb-16">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Column - Ingredient Details */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-rose-100 -mt-20 relative z-10">
              <h2 className="text-3xl font-serif font-bold text-gray-800 mb-6 pb-4 border-b border-rose-100">
                Fragrance Composition
              </h2>
              
              {ingredients ? (
                <div className="space-y-8">
                  {/* Top Notes */}
                  <div>
                    <h3 className="text-lg font-medium text-rose-600 mb-4 flex items-center">
                      <span className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center mr-3">
                        1
                      </span>
                      Top Notes
                    </h3>
                    <p className="text-gray-700 pl-11">
                      {ingredients.slice(0, 2).join(' • ')}
                    </p>
                  </div>

                  {/* Heart Notes */}
                  <div>
                    <h3 className="text-lg font-medium text-rose-600 mb-4 flex items-center">
                      <span className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center mr-3">
                        2
                      </span>
                      Heart Notes
                    </h3>
                    <p className="text-gray-700 pl-11">
                      {ingredients.slice(2, 4).join(' • ')}
                    </p>
                  </div>

                  {/* Base Notes */}
                  <div>
                    <h3 className="text-lg font-medium text-rose-600 mb-4 flex items-center">
                      <span className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center mr-3">
                        3
                      </span>
                      Base Notes
                    </h3>
                    <p className="text-gray-700 pl-11">
                      {ingredients.slice(4).join(' • ')}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 italic">Ingredient information not available</p>
              )}
            </div>
          </div>

          {/* Right Column - Product Details */}
          <div className="w-full lg:w-1/2">
            <div className="sticky top-8 space-y-8">
              {/* Image Gallery */}
              {validImages.length > 0 && (
                <div className="relative rounded-2xl shadow-xl overflow-hidden bg-white">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImageIndex}
                      src={validImages[currentImageIndex]}
                      alt="Perfume"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-96 object-contain"
                    />
                  </AnimatePresence>
                  
                  {validImages.length > 1 && (
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                      {validImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-3 h-3 rounded-full transition ${currentImageIndex === index ? 'bg-rose-600' : 'bg-white/70'}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Product Info Card */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-rose-100">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-3xl font-serif font-bold text-gray-800">
                      {perfume?.name ?? "Unknown Perfume"}
                    </h1>
                    <p className="text-xl text-rose-600 font-medium">
                      by {perfume?.brandName}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full">
                    <FaStar className="text-amber-400" />
                    <span className="font-medium">4.8</span>
                    <span className="text-xs text-gray-500 ml-1">(128)</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  A luxurious fragrance that combines {ingredients?.slice(0, 3).join(', ')} 
                  {ingredients && ingredients.length > 3 ? ' and more' : ''} for a captivating scent experience.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between py-3 border-b border-rose-50">
                    <span className="text-gray-600">Volume:</span>
                    <span className="font-medium">{perfume?.volume} ml</span>
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-gray-600 text-xl">Price:</span>
                    <span className="text-3xl font-bold text-rose-600">
                      ${perfume?.price?.toFixed(2) ?? "N/A"}
                    </span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleBuyPerfume}
                    className="flex-1 py-4 bg-gradient-to-r from-rose-600 to-rose-500 text-white rounded-xl font-medium text-lg flex items-center justify-center gap-3 shadow-lg hover:shadow-rose-300/50 transition-all"
                  >
                    <FaShoppingCart />
                    Add to Collection
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-14 h-14 flex items-center justify-center bg-white border border-rose-200 rounded-xl text-rose-500 hover:bg-rose-50 transition-colors"
                  >
                    <FaHeart />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}