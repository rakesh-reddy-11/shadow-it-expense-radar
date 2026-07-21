import { useShop } from "@/context/ShopContext";

const categories = [
  {
    id: "women",
    title: "EXECUTIVE WOMEN",
    subtitle: "POWER BLAZERS & MULBERRY SILK BLOUSES",
    image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "men",
    title: "EXECUTIVE MEN",
    subtitle: "ITALIAN WOOL SUITS & FORMAL SHIRTS",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "accessories",
    title: "LEATHER BRIEFCASES",
    subtitle: "FULL-GRAIN CALFSKIN PORTFOLIOS",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
  },
];

const ZaraCategoryGrid = () => {
  const { setSelectedGender, setSelectedCategory } = useShop();

  const handleSelect = (id: string) => {
    if (id === 'women') {
      setSelectedGender('women');
      setSelectedCategory('all');
    } else if (id === 'men') {
      setSelectedGender('men');
      setSelectedCategory('all');
    } else {
      setSelectedGender('all');
      setSelectedCategory('accessories');
    }
    const element = document.getElementById('catalog');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-background border-b border-border/60">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Section Title */}
        <div className="mb-8 flex items-baseline justify-between border-b border-foreground pb-2">
          <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight">
            TWIXES HUB COLLECTIONS
          </h2>
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            EXECUTIVE 2026
          </span>
        </div>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((item) => (
            <div
              key={item.title}
              onClick={() => handleSelect(item.id)}
              className="group relative aspect-[3/4] overflow-hidden bg-muted cursor-pointer shadow-sm transition-all border border-border/40"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <h3 className="text-xl font-bold tracking-tight uppercase group-hover:underline">
                  {item.title}
                </h3>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-300">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ZaraCategoryGrid;
