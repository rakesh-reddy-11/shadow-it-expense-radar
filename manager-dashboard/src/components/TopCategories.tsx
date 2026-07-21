import { useShop } from "@/context/ShopContext";

const topCategories = [
  {
    id: "suits",
    name: "SUITS & BLAZERS",
    subtitle: "ITALIAN MERINO WOOL & POWER BLAZERS",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "shirts",
    name: "FORMAL SHIRTS",
    subtitle: "NON-IRON EGYPTIAN COTTON & PURE SILK BLOUSES",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "jeans",
    name: "BAGGY JEANS",
    subtitle: "90s RELAXED RIGID DENIM",
    image: "https://images.unsplash.com/photo-1542272604-780c96856592?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "hoodies",
    name: "HOODIES & SWEATSHIRTS",
    subtitle: "420 GSM HEAVY FRENCH TERRY FLEECE",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop",
  },
];

const TopCategories = () => {
  const { setSelectedCategory, setSelectedGender } = useShop();

  const handleCategoryClick = (catId: string) => {
    setSelectedGender('all');
    setSelectedCategory(catId);
    const element = document.getElementById('catalog');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-12 bg-background border-b border-border/40">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-black tracking-tight text-foreground uppercase border-b-2 border-foreground pb-2 inline-block">
            FEATURED GENRES
          </h2>
        </div>

        {/* 4-Column Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {topCategories.map((category) => (
            <div
              key={category.name}
              onClick={() => handleCategoryClick(category.id)}
              className="group relative aspect-[3/4] overflow-hidden bg-muted cursor-pointer shadow-sm rounded-xl border border-border/40 hover:shadow-2xl transition-all"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Bottom Left Overlay Text */}
              <div className="absolute bottom-4 left-4 right-4 z-10 text-white space-y-1">
                <span className="text-base md:text-lg font-black tracking-wider uppercase block drop-shadow-md group-hover:underline">
                  {category.name}
                </span>
                <span className="text-[9px] font-semibold tracking-widest text-neutral-300 uppercase block">
                  {category.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TopCategories;
