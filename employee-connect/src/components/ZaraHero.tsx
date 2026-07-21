import { useState, useEffect } from "react";
import { useShop } from "@/context/ShopContext";

const heroSlides = [
  {
    id: 1,
    title: "TWIXES HUB",
    subtitle: "EXECUTIVE WORKWEAR 2026 • PRICES ₹1,499 - ₹4,999",
    tagline: "ITALIAN SUITS, BLAZERS, SHIRTS & BAGGY DENIM",
    gender: "all" as const,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "POWER TAILORING",
    subtitle: "WOMEN'S COLLECTION • STARTING ₹1,499",
    tagline: "POWER BLAZERS, SILK BLOUSES & ANKLE TROUSERS",
    gender: "women" as const,
    image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "BOARDROOM LUXURY",
    subtitle: "MEN'S COLLECTION • PRICES UP TO ₹4,999",
    tagline: "SUPER 130s SUIT SETS, OXFORD SHIRTS & OVERCOATS",
    gender: "men" as const,
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1600&auto=format&fit=crop",
  },
];

const ZaraHero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { setSelectedGender, setSelectedCategory } = useShop();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleExplore = (gender: 'all' | 'men' | 'women') => {
    setSelectedGender(gender);
    setSelectedCategory('all');
    const element = document.getElementById('catalog');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const slide = heroSlides[currentSlide];

  return (
    <section className="relative w-full h-[85vh] md:h-screen overflow-hidden bg-black text-white pt-16">
      {/* Background Editorial Image */}
      {heroSlides.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000"
          />
          {/* Subtle dark vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30" />
        </div>
      ))}

      {/* TWIXES HUB Clean Minimalist Content Overlay */}
      <div className="relative z-20 container mx-auto px-6 lg:px-12 h-full flex flex-col justify-end pb-20 md:pb-28">
        <div className="max-w-2xl space-y-4 animate-fade-up">
          
          <span className="text-xs font-black uppercase tracking-[0.4em] text-neutral-300 block bg-black/40 backdrop-blur-md px-3 py-1 w-fit rounded border border-white/10">
            {slide.subtitle}
          </span>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-none">
            {slide.title}
          </h1>

          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-neutral-300 max-w-md">
            {slide.tagline}
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={() => handleExplore(slide.gender)}
              className="bg-white text-black hover:bg-neutral-200 text-xs font-extrabold uppercase tracking-[0.3em] px-10 py-4 transition-all shadow-2xl"
            >
              EXPLORE CATALOGUE (₹1,499 - ₹4,999)
            </button>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 right-8 z-20 flex gap-2">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-0.5 transition-all ${
              idx === currentSlide ? 'w-10 bg-white' : 'w-4 bg-white/40'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default ZaraHero;
