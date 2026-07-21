import { useShop } from "@/context/ShopContext";

const Hero = () => {
  const { setSelectedGender, setSelectedCategory } = useShop();

  const handleShopNow = () => {
    setSelectedGender('men');
    setSelectedCategory('all');
    const element = document.getElementById('shop');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-[80vh] md:h-[85vh] overflow-hidden bg-background pt-16">
      {/* Background Image matching Image 5 & 3 */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600&auto=format&fit=crop"
          alt="Luxury Men's Wear - TWIXES The Collective"
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle vignette gradient */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Brand Watermark top right matching Image 3 (C.P. COMPANY style) */}
      <div className="absolute top-24 right-8 z-10 hidden md:block">
        <div className="text-right text-white drop-shadow-lg">
          <span className="text-3xl lg:text-5xl font-black tracking-tighter block font-serif">
            TWIXES
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.3em] block mt-1 opacity-90">
            THE COLLECTIVE LUXURY
          </span>
        </div>
      </div>

      {/* Hero Banner Text & Callout */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 h-full flex items-center justify-center md:justify-start">
        
        {/* Editorial Text Banner matching Image 3 */}
        <div className="text-white drop-shadow-xl space-y-2 max-w-xl text-center md:text-left">
          <span className="text-xs font-black uppercase tracking-[0.4em] bg-white/20 backdrop-blur-md px-3 py-1 rounded-sm inline-block">
            NOW IN INDIA
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight uppercase leading-none">
            EXPLORE THE BRAND
          </h1>
        </div>

        {/* Floating Dark Overlay Box matching Image 5 (NEW ARRIVALS IN MEN'S WEAR) */}
        <div className="absolute right-4 md:right-16 bottom-12 md:bottom-20 z-20 bg-black/90 text-white p-8 md:p-12 max-w-md shadow-2xl border border-white/10 text-center md:text-left animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase leading-tight mb-6">
            NEW ARRIVALS
            <span className="block text-xl md:text-2xl font-light tracking-widest text-neutral-300 mt-2">
              IN MEN'S WEAR
            </span>
          </h2>

          <button
            onClick={handleShopNow}
            className="w-full md:w-auto border-2 border-white text-white hover:bg-white hover:text-black font-extrabold text-xs uppercase px-8 py-3.5 tracking-[0.2em] transition-all duration-300 shadow-md"
          >
            SHOP NOW
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;
