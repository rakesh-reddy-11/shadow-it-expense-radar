import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product4 from "@/assets/product-4.jpg";
import { useShop } from "@/context/ShopContext";

const categories = [
  {
    id: "shirts",
    name: "Shirts & Tees",
    image: product1,
    count: "Oversized & Cubano Fits",
  },
  {
    id: "pants",
    name: "Cargos & Pants",
    image: product2,
    count: "Tactical & Parachute",
  },
  {
    id: "outerwear",
    name: "Hoodies & Jackets",
    image: product4,
    count: "380 GSM Heavy Fleece",
  },
];

const Categories = () => {
  const { setSelectedCategory, setSelectedGender } = useShop();

  const handleCategoryClick = (catId: string) => {
    setSelectedGender('all');
    setSelectedCategory(catId);
    const element = document.getElementById('shop');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 lg:py-32 bg-secondary/30" id="collections">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-primary text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
            Featured Categories
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Shop by Category</h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <div
              key={category.name}
              onClick={() => handleCategoryClick(category.id)}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl cursor-pointer animate-fade-up border border-border/60 hover:border-primary shadow-md"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Background Image */}
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                  {category.count}
                </span>
                <h3 className="text-2xl lg:text-3xl font-extrabold group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <div className="flex items-center gap-2 mt-3 text-xs uppercase tracking-wider font-bold text-primary opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span>Explore Drops</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
