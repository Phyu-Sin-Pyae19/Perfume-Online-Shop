import { Link } from "react-router-dom";

export default function BrandListComponent() {
  const brands = [
    {
      name: "Chanel",
      imageUrl: "/images/b1.jpg",
      bgGradient: "from-pink-100 to-rose-200",
    },
    {
      name: "Victoria'sSecret",
      imageUrl: "/images/b2.jpg",
      bgGradient: "from-purple-100 to-indigo-200",
    },
    {
      name: "Dior",
      imageUrl: "/images/b3.jpg",
      bgGradient: "from-amber-100 to-yellow-200",
    },
    {
      name: "Versace",
      imageUrl: "/images/b4.jpg",
      bgGradient: "from-blue-100 to-cyan-200",
    },
  ];

  return (
    <section className="px-6 py-12 min-h-screen bg-gradient-to-br from-rose-50 to-purple-50">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-4">
          Luxury Perfume Brands
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Discover the world's most exquisite fragrances. Each brand tells a unique story.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {brands.map((brand, index) => (
          <Link
            to={`/brands/${brand.name}`}
            key={index}
            className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
          >
            {/* Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${brand.bgGradient} opacity-80`}
            ></div>
            
            {/* Brand Image */}
            <img
              src={brand.imageUrl}
              alt={brand.name}
              className="w-full h-64 object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
            />
            
            {/* Brand Name Overlay */}
            <div className="absolute inset-0 flex items-end p-6 bg-gradient-to-t from-black/60 to-transparent">
              <h4 className="text-white text-xl font-bold tracking-wide">
              </h4>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}