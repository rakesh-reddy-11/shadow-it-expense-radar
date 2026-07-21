import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

const products = [
  {
    id: 1,
    name: "Essential Oversized Tee",
    price: 68,
    image: product1,
    category: "Tops",
  },
  {
    id: 2,
    name: "Utility Cargo Pants",
    price: 128,
    image: product2,
    category: "Bottoms",
  },
  {
    id: 3,
    name: "Cloud Comfort Hoodie",
    price: 145,
    image: product3,
    category: "Outerwear",
  },
  {
    id: 4,
    name: "Tech Bomber Jacket",
    price: 225,
    image: product4,
    category: "Outerwear",
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 lg:py-32 bg-secondary/30" id="new">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-primary text-sm uppercase tracking-[0.3em] mb-4 block">
            Featured
          </span>
          <h2 className="text-3xl md:text-5xl font-bold">New Arrivals</h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <article
              key={product.id}
              className="group cursor-pointer animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden bg-card rounded-sm mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Quick actions overlay */}
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-foreground text-background px-6 py-3 text-sm uppercase tracking-wider font-semibold hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
                    Quick View
                  </button>
                </div>
                {/* Category tag */}
                <span className="absolute top-4 left-4 bg-background/90 text-foreground text-xs uppercase tracking-wider px-3 py-1">
                  {product.category}
                </span>
              </div>
              {/* Product Info */}
              <div className="space-y-1">
                <h3 className="text-base font-medium group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-muted-foreground">${product.price}</p>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="#shop"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-foreground hover:text-primary transition-colors group"
          >
            View All Products
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
