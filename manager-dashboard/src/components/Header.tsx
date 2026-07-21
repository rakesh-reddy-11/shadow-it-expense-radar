import { useState } from "react";
import { useShop } from "@/context/ShopContext";
import { Menu, X, Search, ShoppingBag, Heart, User as UserIcon, Shield } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [isMenuDrawerOpen, setIsMenuDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  const {
    cart,
    wishlist,
    user,
    setIsCartOpen,
    setIsAuthOpen,
    setIsOrderHistoryOpen,
    setSelectedGender,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
  } = useShop();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleDeptSelect = (dept: string) => {
    if (dept === 'Men' || dept === 'Women' || dept === 'Kids' || dept === 'Accessories' || dept === 'Footwear') {
      setSelectedGender(dept as any);
    } else {
      setSelectedGender('all');
    }
    setSelectedCategory('all');
    setIsMenuDrawerOpen(false);
    navigate('/');
    const element = document.getElementById('catalog');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
        {/* TOP ROW: LOGO & ACTIONS */}
        <div className="container mx-auto px-4 lg:px-8 border-b border-border/40">
          <div className="flex items-center justify-between h-14 md:h-16">
            
            {/* Left: Brand Logo (TWIXES HUB) */}
            <Link
              to="/"
              onClick={() => {
                setSelectedGender('all');
                setSelectedCategory('all');
                setSearchQuery('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-2xl sm:text-3xl font-black tracking-tight text-foreground flex items-center gap-2 font-poppins uppercase"
            >
              TWIXES HUB
            </Link>

            {/* Right: Search, Login, Wishlist, Cart */}
            <div className="flex items-center gap-5 text-xs font-bold uppercase tracking-wider">
              
              {/* Search Bar Input */}
              <div className="relative flex items-center">
                {isSearchOpen ? (
                  <div className="flex items-center border-b-2 border-foreground pb-0.5 animate-fade-in">
                    <input
                      type="text"
                      placeholder="SEARCH PRODUCT, BRAND..."
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        navigate('/');
                        const element = document.getElementById('catalog');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-transparent text-xs text-foreground focus:outline-none w-36 sm:w-56 tracking-wider uppercase font-semibold"
                      autoFocus
                    />
                    <button
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="p-1 text-foreground hover:text-muted-foreground"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsSearchOpen(true)}
                    className="flex items-center gap-1.5 text-foreground hover:text-muted-foreground transition-colors"
                  >
                    <Search className="w-4 h-4" />
                    <span className="hidden sm:inline">Search</span>
                  </button>
                )}
              </div>

              {/* Login / User Profile */}
              <button
                onClick={() => {
                  if (user) {
                    setIsOrderHistoryOpen(true);
                  } else {
                    setIsAuthOpen(true);
                  }
                }}
                className="flex items-center gap-1.5 text-foreground hover:text-muted-foreground transition-colors"
              >
                <UserIcon className="w-4 h-4" />
                <span className="hidden sm:inline">{user ? user.name.split(' ')[0] : 'Login'}</span>
              </button>

              {/* Wishlist */}
              <button
                onClick={() => handleDeptSelect('all')}
                className="flex items-center gap-1.5 text-foreground hover:text-rose-600 transition-colors"
              >
                <Heart className="w-4 h-4" />
                <span className="hidden sm:inline">Wishlist</span>
                {wishlist.length > 0 && <span className="text-[10px] text-rose-600 font-black">({wishlist.length})</span>}
              </button>

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-1.5 text-foreground hover:text-muted-foreground transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Cart [{cartCount}]</span>
              </button>

            </div>

          </div>
        </div>

        {/* BOTTOM ROW: NAVIGATION BAR (Home, New, Women, Men, Kids, Beauty, Sale, Menu) */}
        <div className="container mx-auto px-4 lg:px-8 py-2.5 flex items-center justify-between text-xs font-black uppercase tracking-widest text-foreground">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            <Link to="/" onClick={() => handleDeptSelect('all')} className="hover:text-muted-foreground transition-colors">
              Home
            </Link>
            <button onClick={() => handleDeptSelect('all')} className="hover:text-muted-foreground transition-colors">
              New
            </button>
            <button onClick={() => handleDeptSelect('Women')} className="hover:text-muted-foreground transition-colors">
              Women
            </button>
            <button onClick={() => handleDeptSelect('Men')} className="hover:text-muted-foreground transition-colors">
              Men
            </button>
            <button onClick={() => handleDeptSelect('Kids')} className="hover:text-muted-foreground transition-colors">
              Kids
            </button>
            <button onClick={() => handleDeptSelect('Accessories')} className="hover:text-muted-foreground transition-colors">
              Beauty & Accessories
            </button>
            <button onClick={() => handleDeptSelect('Footwear')} className="hover:text-rose-600 transition-colors text-rose-600 font-black">
              Sale %
            </button>
            <Link to="/admin" className="text-amber-600 hover:underline flex items-center gap-1">
              <Shield className="w-3 h-3" /> Admin
            </Link>
          </div>

          <button
            onClick={() => setIsMenuDrawerOpen(true)}
            className="flex items-center gap-1.5 ml-4 hover:text-muted-foreground transition-colors"
          >
            <Menu className="w-4 h-4" />
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </header>

      {/* Side Menu Drawer */}
      {isMenuDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fade-in">
          <div className="bg-background text-foreground w-full max-w-sm h-full shadow-2xl p-8 flex flex-col justify-between border-l border-border relative animate-slide-in">
            
            <button
              onClick={() => setIsMenuDrawerOpen(false)}
              className="absolute top-6 right-6 text-foreground hover:text-muted-foreground p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="mt-12 space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground block">
                  DEPARTMENTS
                </span>

                <button
                  onClick={() => handleDeptSelect('Women')}
                  className="block text-2xl font-black tracking-tight text-foreground hover:translate-x-2 transition-transform text-left w-full"
                >
                  WOMEN'S COLLECTION
                </button>

                <button
                  onClick={() => handleDeptSelect('Men')}
                  className="block text-2xl font-black tracking-tight text-foreground hover:translate-x-2 transition-transform text-left w-full"
                >
                  MEN'S COLLECTION
                </button>

                <button
                  onClick={() => handleDeptSelect('Kids')}
                  className="block text-2xl font-black tracking-tight text-foreground hover:translate-x-2 transition-transform text-left w-full"
                >
                  KIDS COLLECTION
                </button>

                <button
                  onClick={() => handleDeptSelect('Accessories')}
                  className="block text-2xl font-black tracking-tight text-foreground hover:translate-x-2 transition-transform text-left w-full"
                >
                  ACCESSORIES & BAGS
                </button>

                <button
                  onClick={() => handleDeptSelect('Footwear')}
                  className="block text-2xl font-black tracking-tight text-foreground hover:translate-x-2 transition-transform text-left w-full"
                >
                  FOOTWEAR
                </button>
              </div>

              <div className="space-y-3 pt-6 border-t border-border text-xs font-bold uppercase tracking-widest text-muted-foreground">
                <Link to="/about" onClick={() => setIsMenuDrawerOpen(false)} className="block hover:text-foreground">About Us</Link>
                <Link to="/contact" onClick={() => setIsMenuDrawerOpen(false)} className="block hover:text-foreground">Contact Us</Link>
                <Link to="/faqs" onClick={() => setIsMenuDrawerOpen(false)} className="block hover:text-foreground">FAQs</Link>
                <Link to="/returns" onClick={() => setIsMenuDrawerOpen(false)} className="block hover:text-foreground">Returns & Refunds</Link>
                <Link to="/blog" onClick={() => setIsMenuDrawerOpen(false)} className="block hover:text-foreground">Style Guide / Blog</Link>
                <Link to="/admin" onClick={() => setIsMenuDrawerOpen(false)} className="block hover:text-foreground font-black text-amber-600">Admin Dashboard</Link>
              </div>
            </div>

            <div className="pt-6 border-t border-border text-[10px] uppercase tracking-widest text-muted-foreground space-y-1">
              <p>© 2026 TWIXES HUB PVT LTD</p>
              <p>ALL RIGHTS RESERVED</p>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Header;
