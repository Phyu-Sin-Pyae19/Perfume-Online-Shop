import { useRef, useState } from "react";


export default function AboutComponent (){
 
  const[isMuted, setIsMuted] = useState(true);
  const [showRipple, setShowRipple] = useState(false);

  const toggleMute = () => {
    if (isMuted) {
      // Show ripple only when unmuting
      setShowRipple(true);
      setTimeout(() => setShowRipple(false), 600); // hide ripple after 0.6s
    }
    setIsMuted(!isMuted);
  };

  const carouselRef = useRef<HTMLDivElement>(null);

  return (
    <div className="overflow-hidden">
      <section className="relative w-full h-screen max-h-[90vh] overflow-hidden">
      {/* Video */}
      <div className="relative w-full h-full max-h-[100vh]">
        <video
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/images/chanelmv2.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Sound toggle button */}
        <button
          onClick={toggleMute}
          className="absolute bottom-8 right-8 p-3 bg-white/10 backdrop-blur-lg 
          rounded-full border border-white/20 hover:bg-white/20
           hover:border-white/30 focus:outline-none group transition-all duration-300"
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {/* Ripple Animation */}
          {showRipple && (
            <span className="absolute inset-0 rounded-full bg-white/30 animate-ping scale-100" />
          )}

          {/* Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="relative h-8 w-8 text-white transition-transform duration-200 group-hover:scale-110"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <title>{isMuted ? "Muted" : "Unmuted"}</title>
            {isMuted ? (
              <>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 
                  011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
                />
              </>
            ) : (
              <>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15.536 8.464a5 5 0 010 7.072"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6a7.975 7.975 0 015.657 2.343"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12
                   4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce w-8 h-12 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white mt-2 rounded-full" />
        </div>
      </div>
    </section>

      {/* Hero Section */}
        <section className="relative py-25 bg-cover bg-fixed" style={{ backgroundImage: "url('/images/')" }}>
  {/* Overlay for better text readability */}
  <div className="absolute inset-0 bg-black/20"></div>
  
  {/* Subtle texture overlay */}
  <div className="absolute inset-0 bg-[url('/images/bg6.jpg')] opacity-20"></div>

  <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
    <div className="flex flex-col md:flex-row items-center gap-16">
      <div className="flex-1 p-10 border-0">
        <h2 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 mb-8 leading-tight">
         Timeless Perfume <span className="text-rose-600">Scent</span> 
        </h2>

        <div className="space-y-6 text-lg text-gray-800">
          <p className="leading-relaxed">
            Since our founding in <span className="font-semibold text-rose-600">2021</span>, 
            <span className="text-rose-600 font-medium"> ScentHaven</span> has been dedicated 
            to offering only <span className="font-medium">authentic</span> and premium-quality perfumes.
          </p>

          <p className="leading-relaxed">
            We believe fragrance is more than just a scent — it’s an <span className="italic">invisible signature</span>. 
            Each bottle in our collection is crafted with care, using genuine ingredients that tell a story.
          </p>

          <p className="leading-relaxed">
            Our pricing reflects the <span className="font-medium">exclusive nature</span> of our products. 
            These are not everyday perfumes for the masses — they are <span className="italic">elevated olfactory experiences</span> 
            for those who seek true luxury and individuality.
          </p>

          <p className="leading-relaxed">
            Explore how our signature scents can transform your daily rituals into unforgettable sensory moments.
          </p>
        </div>
      </div>

      {/* Optional image column */}
      {/* <div className="flex-1">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition duration-700">
          <img 
            src="/images/perfume-atelier.jpg" 
            alt="Perfume atelier craftsmanship"
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30"></div>
        </div>
      </div> */}
    </div>
  </div>
</section>


      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-pink-600 font-semibold tracking-wider">WHY CHOOSE US</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mt-2">
              The ScentHaven Difference
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                    <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                  </svg>
                ),
                title: "Authentic Craftsmanship",
                description: "Each fragrance is developed using traditional techniques passed down through generations of perfumers."
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                    <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.625zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.875v-6.75z" />
                  </svg>
                ),
                title: "Ethical Sourcing",
                description: "We partner directly with growers to ensure sustainable harvesting of precious botanicals."
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                    <path fillRule="evenodd" d="M4.804 21.644A6.707 6.707 0 006 21.75a6.721 6.721 0 003.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 01-.814 1.686.75.75 0 00.44 1.223zM8.25 10.875a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM10.875 12a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm4.875-1.125a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25z" clipRule="evenodd" />
                  </svg>
                ),
                title: "Personal Consultation",
                description: "Our fragrance experts provide tailored recommendations based on your preferences and personality."
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-pink-100"
              >
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto text-pink-600">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-center text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 text-center">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scent Families */}
      <section className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <div className="text-center mb-16">
      <span className="text-pink-600 font-semibold tracking-wider">EXPLORE</span>
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mt-2">
        Our Signature Scent Families
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mt-4">
        Discover the perfect fragrance personality for every mood and occasion
      </p>
    </div>

    <div className="relative">
      
      {/* Carousel container */}
      <div className="overflow-hidden">
        <div ref={carouselRef}
        className="flex space-x-6 py-4 px-2 overflow-x-auto scroll-smooth ">
          {[
            {
              image: "/images/floral.jpg",
              title: "Floral",
              subtitle: "Romantic & Feminine",
              description: "Delicate bouquets of jasmine, rose, and peony"
            },
            {
              image: "/images/herbal.jpg",
              title: "Herbal",
              subtitle: "Green & Aromatic",
              description: "Fresh basil, lavender, and mint compositions"
            },
            {
              image: "/images/aquatic.jpg",
              title: "Aquatic",
              subtitle: "Fresh & Clean",
              description: "Ocean breezes and crisp water notes"
            },
            {
              image: "/images/fruity.jpg",
              title: "Fruity",
              subtitle: "Playful & Sweet",
              description: "Juicy berries, peach, and tropical fruits"
            },     
            {
              image: "/images/citrus.jpg",
              title: "Citrus",
              subtitle: "Fresh & Vibrant",
              description: "Zesty bergamot, lemon, and grapefruit accords"
            },
            {
              image: "/images/oriental.jpg",
              title: "Oriental",
              subtitle: "Luxurious & Spicy",
              description: "Warm vanilla, amber, and exotic spice blends"
            },
            
            {
              image: "/images/gourmand.jpg",
              title: "Gourmand",
              subtitle: "Sweet & Edible",
              description: "Delicious vanilla, caramel, and chocolate accords"
            },
             {
              image: "/images/woody.jpg",
              title: "Woody",
              subtitle: "Earthy & Warm",
              description: "Rich sandalwood, cedar, and vetiver notes"
            }
           ].map((family, index) => (
            <div 
              key={index}
              className="group relative flex-shrink-0 w-64 h-80 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 horizontal-scroll"
            >
              <img 
                src={family.image}
                alt={family.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white mb-1">{family.title}</h3>
                <p className="text-pink-200 font-medium mb-3">{family.subtitle}</p>
                <p className="text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {family.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Founder's Note */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="bg-pink-50 rounded-3xl p-10 md:p-12 shadow-inner border border-pink-100">
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="flex-shrink-0">
                <div className="relative">
                  <img 
                    src="/images/founder.jpg"
                    alt="Founder"
                    className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <div className="absolute -bottom-3 -right-3 bg-pink-600 text-white p-3 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                      <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div>
                <blockquote className="text-lg text-gray-700 italic mb-6">
                  "Fragrance is the most powerful memory trigger - more vivid than photos, more immediate than music. 
                  At ScentHaven, we don't just sell perfumes; we craft bottled emotions that become part of your life's story."
                </blockquote>
                <div>
                  <p className="font-bold text-gray-900">Isabelle</p>
                  <p className="text-pink-600">Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

};

