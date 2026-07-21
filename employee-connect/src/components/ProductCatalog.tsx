import { useState, useMemo } from 'react';
import { useShop } from '@/context/ShopContext';
import { Product } from '@/data/products';
import { Heart, ArrowUpDown, Filter, ChevronRight, Eye } from 'lucide-react';

const ProductCatalog = () => {
  const {
    products,
    selectedGender,
    setSelectedGender,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    toggleWishlist,
    isInWishlist,
    addToCart,
    setSelectedProductModal,
  } = useShop();

  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  // Define dedicated Zara-style apparel sections
  const sections = [
    {
      id: 'suits',
      title: '01. SUITS & TAILORED BLAZERS',
      subtitle: 'ITALIAN MERINO WOOL SUIT SETS & SINGLE-BUTTON POWER BLAZERS',
      category: 'suits',
    },
    {
      id: 'shirts',
      title: '02. FORMAL SHIRTS & SILK BLOUSES',
      subtitle: 'NON-IRON GIZA EGYPTIAN COTTON & 100% PURE MULBERRY SILK',
      category: 'shirts',
    },
    {
      id: 'trousers',
      title: '03. TAILORED DRESS TROUSERS',
      subtitle: 'HIGH-WAIST ANKLE TROUSERS & PLEATED FORMAL DRESS PANTS',
      category: 'trousers',
    },
    {
      id: 'jeans',
      title: '04. BAGGY JEANS & DENIM',
      subtitle: '90s RELAXED 14OZ RIGID DENIM & HIGH-RISE WIDE-LEG JEANS',
      category: 'jeans',
    },
    {
      id: 'hoodies',
      title: '05. HEAVYWEIGHT HOODIES & SWEATSHIRTS',
      subtitle: '420 GSM FRENCH TERRY FLEECE & CROPPED EXECUTIVE SWEATSHIRTS',
      category: 'hoodies',
    },
    {
      id: 'dresses',
      title: '06. EXECUTIVE WORK DRESSES',
      subtitle: 'PONTE KNITTED FORMAL SHEATH DRESSES & TAILORED WORKWEAR',
      category: 'dresses',
    },
    {
      id: 'outerwear',
      title: '07. OVERCOATS & TRENCH COATS',
      subtitle: 'VIRGIN WOOL-CASHMERE OVERCOATS & FAUX LEATHER TRENCHES',
      category: 'outerwear',
    },
    {
      id: 'accessories',
      title: '08. LEATHER BRIEFCASES & ACCESSORIES',
      subtitle: '100% FULL-GRAIN ITALIAN CALFSKIN PORTFOLIOS & ACCESSORIES',
      category: 'accessories',
    },
  ];

  // Helper to scroll cleanly to a section
  const scrollToSection = (sectionId: string) => {
    setSelectedCategory('all');
    const el = document.getElementById(`section-${sectionId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Filter products by active gender & search
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Gender filter
      if (selectedGender !== 'all') {
        if (product.gender !== selectedGender && product.gender !== 'unisex') {
          return false;
        }
      }
      // Search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesBrand = product.brand.toLowerCase().includes(query);
        const matchesCat = product.category.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesCat) return false;
      }
      return true;
    });
  }, [products, selectedGender, searchQuery]);

  return (
    <section className="py-12 bg-background" id="catalog">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Zara Editorial Catalog Header */}
        <div className="text-center mb-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground block mb-1">
            TWIXES HUB BRAND ARCHIVE
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground uppercase">
            INDIVIDUAL CLOTHING SECTIONS
          </h2>
          <p className="text-xs md:text-sm text-muted-foreground mt-2 max-w-xl mx-auto font-medium">
            Explore dedicated sections for Suits, Shirts, Trousers, Baggy Jeans, Hoodies & Overcoats for Men & Women.
          </p>
        </div>

        {/* Sticky Sub-Navigation Section Jumper */}
        <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-md py-4 border-t border-b border-foreground mb-12 shadow-sm">
          
          {/* Gender Selector Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2 bg-secondary p-1 rounded-full border border-border">
              <button
                onClick={() => setSelectedGender('all')}
                className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                  selectedGender === 'all'
                    ? 'bg-foreground text-background shadow'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                ALL (MEN & WOMEN)
              </button>
              <button
                onClick={() => setSelectedGender('men')}
                className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                  selectedGender === 'men'
                    ? 'bg-foreground text-background shadow'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                MEN'S DEPT
              </button>
              <button
                onClick={() => setSelectedGender('women')}
                className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                  selectedGender === 'women'
                    ? 'bg-foreground text-background shadow'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                WOMEN'S DEPT
              </button>
            </div>

            {searchQuery && (
              <div className="text-xs text-muted-foreground">
                Filtering by "<strong>{searchQuery}</strong>" (
                <button onClick={() => setSearchQuery('')} className="underline font-bold text-foreground">
                  Clear
                </button>
                )
              </div>
            )}
          </div>

          {/* Quick Jump Pills for Section-by-Section Browsing */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                className="whitespace-nowrap px-3.5 py-1.5 rounded bg-card hover:bg-foreground hover:text-background border border-border transition-all text-[11px]"
              >
                {sec.title}
              </button>
            ))}
          </div>

        </div>

        {/* SECTION BY SECTION PRODUCT SHOWCASE */}
        <div className="space-y-20">
          {sections.map((sec) => {
            // Get products matching this section category
            const sectionProducts = filteredProducts.filter((p) => p.category === sec.category);

            if (sectionProducts.length === 0) return null;

            return (
              <div key={sec.id} id={`section-${sec.id}`} className="scroll-mt-36 border-b border-border/40 pb-16">
                
                {/* Zara Style Section Header */}
                <div className="mb-8 border-l-4 border-foreground pl-4 flex flex-col md:flex-row md:items-end justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground block">
                      SECTION CATALOGUE
                    </span>
                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-foreground">
                      {sec.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-medium mt-1">
                      {sec.subtitle}
                    </p>
                  </div>

                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    {sectionProducts.length} ITEMS AVAILABLE
                  </span>
                </div>

                {/* Section Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {sectionProducts.map((product) => {
                    const inWishlist = isInWishlist(product.id);
                    const isHovered = hoveredProduct === product.id;

                    return (
                      <article
                        key={product.id}
                        onMouseEnter={() => setHoveredProduct(product.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                        className="group bg-card border border-border/60 rounded-xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-foreground/50 transition-all duration-300 flex flex-col justify-between"
                      >
                        {/* Product Image Container */}
                        <div
                          onClick={() => setSelectedProductModal(product)}
                          className="relative aspect-[3/4] overflow-hidden bg-muted cursor-pointer"
                        >
                          <img
                            src={isHovered && product.hoverImage ? product.hoverImage : product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />

                          {/* Discount & Tag Badges */}
                          <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                            {product.isBestSeller && (
                              <span className="bg-foreground text-background text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded shadow">
                                BESTSELLER
                              </span>
                            )}
                            {product.discount > 0 && (
                              <span className="bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded shadow">
                                {product.discount}% OFF
                              </span>
                            )}
                          </div>

                          {/* Wishlist Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(product.id);
                            }}
                            className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-background/80 backdrop-blur-md flex items-center justify-center transition-transform active:scale-90 ${
                              inWishlist ? 'text-rose-600' : 'text-foreground/70 hover:text-foreground'
                            }`}
                            aria-label="Wishlist"
                          >
                            <Heart className={`w-4.5 h-4.5 ${inWishlist ? 'fill-current' : ''}`} />
                          </button>

                          {/* Zara Style Quick Add Size Hover Bar */}
                          <div className="absolute inset-x-0 bottom-0 bg-background/95 backdrop-blur-md p-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-1.5 border-t border-border">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mr-1">ADD SIZE:</span>
                            {product.sizes.map((sz) => (
                              <button
                                key={sz}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  addToCart(product, sz, product.colors[0]?.name || 'Standard');
                                }}
                                className="text-[10px] font-bold uppercase px-2 py-1 bg-background hover:bg-foreground hover:text-background rounded transition-colors border border-border"
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Product Information */}
                        <div className="p-4 space-y-2 text-left flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">
                              <span>{product.brand}</span>
                              <span className="text-foreground">{product.gender === 'unisex' ? 'Unisex' : `${product.gender}'s`}</span>
                            </div>

                            <h4
                              onClick={() => setSelectedProductModal(product)}
                              className="text-xs font-black uppercase tracking-wider text-foreground line-clamp-1 cursor-pointer hover:underline"
                            >
                              {product.name}
                            </h4>
                          </div>

                          {/* Price & Quick View Button */}
                          <div className="pt-2 border-t border-border/40 flex items-center justify-between">
                            <div className="flex items-baseline gap-2">
                              <span className="text-sm font-black text-foreground">
                                ₹{product.price.toLocaleString('en-IN')}.00
                              </span>
                              {product.originalPrice > product.price && (
                                <span className="text-[11px] text-muted-foreground line-through">
                                  ₹{product.originalPrice.toLocaleString('en-IN')}.00
                                </span>
                              )}
                            </div>

                            <button
                              onClick={() => setSelectedProductModal(product)}
                              className="text-[10px] font-bold uppercase underline text-foreground hover:text-muted-foreground flex items-center gap-1"
                            >
                              <Eye className="w-3 h-3" /> QUICK VIEW
                            </button>
                          </div>
                        </div>

                      </article>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ProductCatalog;
