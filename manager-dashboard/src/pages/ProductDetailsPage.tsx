import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useShop } from "@/context/ShopContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PRODUCTS, Product } from "@/data/products";
import { Heart, Star, ShoppingBag, Truck, RotateCcw, ShieldCheck, Minus, Plus } from "lucide-react";
import ProductModal from "@/components/ProductModal";
import AuthModal from "@/components/AuthModal";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import OrderHistoryModal from "@/components/OrderHistoryModal";

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, setIsCartOpen, setSelectedProductModal } = useShop();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [selectedColor, setSelectedColor] = useState(product.colors[0] || "Standard");
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "M");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.image);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0] || "Standard");
      setSelectedSize(product.sizes[0] || "M");
      setActiveImage(product.image);
      window.scrollTo(0, 0);
    }
  }, [id, product]);

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize, selectedColor);
    }
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setIsCartOpen(true);
  };

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.gender === product.gender)).slice(0, 4);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-black selection:text-white font-manrope">
      <Header />

      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          
          {/* Breadcrumbs */}
          <nav className="text-xs uppercase font-bold tracking-widest text-muted-foreground mb-8 border-b border-border/60 pb-3">
            <Link to="/" className="hover:text-foreground">Home</Link> &gt;{" "}
            <span className="hover:text-foreground">{product.gender}</span> &gt;{" "}
            <span className="hover:text-foreground">{product.category}</span> &gt;{" "}
            <span className="text-foreground font-black">{product.name}</span>
          </nav>

          {/* Product Detail Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Thumbnails + Main Image (7 Columns) */}
            <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
              
              {/* Vertical Thumbnail Strip */}
              <div className="flex md:flex-col gap-3 justify-center md:justify-start">
                <button
                  onClick={() => setActiveImage(product.image)}
                  className={`w-16 h-20 border-2 overflow-hidden rounded transition-all ${
                    activeImage === product.image ? "border-foreground scale-105" : "border-border opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={product.image} alt="Thumbnail 1" className="w-full h-full object-cover" />
                </button>

                {product.hoverImage && (
                  <button
                    onClick={() => setActiveImage(product.hoverImage!)}
                    className={`w-16 h-20 border-2 overflow-hidden rounded transition-all ${
                      activeImage === product.hoverImage ? "border-foreground scale-105" : "border-border opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={product.hoverImage} alt="Thumbnail 2" className="w-full h-full object-cover" />
                  </button>
                )}
              </div>

              {/* Large Product Image */}
              <div className="flex-1 aspect-[3/4] bg-muted overflow-hidden rounded-xl border border-border relative">
                <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 bg-foreground text-background text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded">
                  {product.tag}
                </span>
              </div>

            </div>

            {/* Product Meta & Actions (5 Columns) */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <div>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground block mb-1">
                  {product.brand}
                </span>

                <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-foreground font-poppins">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-foreground">
                    {product.rating} ({product.reviews} Reviews)
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 border-y border-border/60 py-4">
                <span className="text-3xl font-black text-foreground font-poppins">
                  ₹{product.price.toLocaleString("en-IN")}.00
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-base text-muted-foreground line-through">
                    ₹{product.originalPrice.toLocaleString("en-IN")}.00
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="bg-emerald-600 text-white text-xs font-black px-2 py-0.5 rounded">
                    {product.discount}% OFF
                  </span>
                )}
              </div>

              {/* Color Picker */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-foreground block">
                  COLOR: <span className="text-muted-foreground font-semibold">{selectedColor}</span>
                </label>
                <div className="flex items-center gap-3">
                  {product.colors.map((clr) => (
                    <button
                      key={clr}
                      onClick={() => setSelectedColor(clr)}
                      className={`px-4 py-2 text-xs font-bold uppercase rounded border transition-all ${
                        selectedColor === clr ? "bg-foreground text-background border-foreground shadow" : "bg-card border-border hover:border-foreground"
                      }`}
                    >
                      ○ {clr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Picker */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-foreground block">
                  SIZE: <span className="text-muted-foreground font-semibold">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-12 h-12 text-xs font-extrabold uppercase rounded border transition-all ${
                        selectedSize === sz ? "bg-foreground text-background border-foreground shadow-md" : "bg-card border-border hover:border-foreground"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Counter */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-foreground block">
                  QUANTITY
                </label>
                <div className="flex items-center gap-4 border border-border w-fit p-1 rounded">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2 text-foreground hover:bg-muted rounded"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-black px-4">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2 text-foreground hover:bg-muted rounded"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4">
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-foreground text-background hover:bg-neutral-800 text-xs font-black uppercase tracking-[0.25em] py-4 rounded shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" /> ADD TO BAG — ₹{(product.price * quantity).toLocaleString("en-IN")}.00
                </button>

                <button
                  onClick={handleBuyNow}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-black uppercase tracking-[0.25em] py-4 rounded shadow-lg transition-all"
                >
                  BUY NOW
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`w-full py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border border-border rounded transition-all ${
                    inWishlist ? "text-rose-600 border-rose-600 bg-rose-50/10" : "hover:border-foreground"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${inWishlist ? "fill-current" : ""}`} />
                  {inWishlist ? "ADDED TO WISHLIST" : "♡ ADD TO WISHLIST"}
                </button>
              </div>

              {/* Guarantee badges */}
              <div className="pt-4 border-t border-border/60 grid grid-cols-2 gap-4 text-xs font-semibold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-foreground" />
                  <span>Free Express Shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-foreground" />
                  <span>14-Day Easy Returns</span>
                </div>
              </div>

            </div>

          </div>

          {/* Description & Details Tab Section */}
          <div className="mt-16 border-t border-border/60 pt-12 space-y-6">
            <h3 className="text-xl font-black uppercase tracking-tight text-foreground font-poppins">
              DESCRIPTION & SPECIFICATIONS
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
              {product.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pt-4 text-xs">
              <div className="bg-card p-4 rounded border border-border space-y-1">
                <span className="font-black uppercase tracking-widest text-muted-foreground block">MATERIAL</span>
                <span className="font-bold text-foreground block">{product.composition}</span>
              </div>
              <div className="bg-card p-4 rounded border border-border space-y-1">
                <span className="font-black uppercase tracking-widest text-muted-foreground block">FIT</span>
                <span className="font-bold text-foreground block">{product.fit}</span>
              </div>
              <div className="bg-card p-4 rounded border border-border space-y-1">
                <span className="font-black uppercase tracking-widest text-muted-foreground block">CARE INSTRUCTIONS</span>
                <span className="font-bold text-foreground block">{product.careInstruction}</span>
              </div>
              <div className="bg-card p-4 rounded border border-border space-y-1">
                <span className="font-black uppercase tracking-widest text-muted-foreground block">SHIPPING & RETURNS</span>
                <span className="font-bold text-foreground block">{product.shippingInfo}</span>
              </div>
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className="mt-16 border-t border-border/60 pt-12 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black uppercase tracking-tight text-foreground font-poppins">
                CUSTOMER REVIEWS ({product.reviews})
              </h3>
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                ★★★★★ <span className="text-foreground text-xs">({product.rating} / 5)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-xl border border-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs">Rohan M.</span>
                  <span className="text-amber-500 text-xs">★★★★★</span>
                </div>
                <p className="text-xs text-muted-foreground">"Exceptional fit and fabric quality. Exceeded expectations!"</p>
              </div>
              <div className="bg-card p-6 rounded-xl border border-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs">Ananya S.</span>
                  <span className="text-amber-500 text-xs">★★★★★</span>
                </div>
                <p className="text-xs text-muted-foreground">"Perfect sizing, beautiful finish, fast 2-day delivery in Mumbai."</p>
              </div>
              <div className="bg-card p-6 rounded-xl border border-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs">Vikram K.</span>
                  <span className="text-amber-500 text-xs">★★★★★</span>
                </div>
                <p className="text-xs text-muted-foreground">"Solid construction and feels premium. Highly recommended!"</p>
              </div>
            </div>
          </div>

          {/* YOU MAY ALSO LIKE */}
          <div className="mt-16 border-t border-border/60 pt-12">
            <h3 className="text-xl font-black uppercase tracking-tight text-foreground font-poppins mb-6">
              YOU MAY ALSO LIKE
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => navigate(`/product/${rel.id}`)}
                  className="group bg-card border border-border/60 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-muted">
                    <img src={rel.image} alt={rel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="p-3 text-left space-y-1">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">{rel.brand}</span>
                    <h4 className="text-xs font-bold uppercase truncate text-foreground">{rel.name}</h4>
                    <span className="text-xs font-black text-foreground">₹{rel.price.toLocaleString("en-IN")}.00</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      <Footer />

      <ProductModal />
      <AuthModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderHistoryModal />
    </div>
  );
};

export default ProductDetailsPage;
