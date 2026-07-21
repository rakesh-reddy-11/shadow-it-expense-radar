import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, PRODUCTS, COUPONS } from '@/data/products';
import { toast } from '@/components/ui/use-toast';

export interface CartItem {
  cartItemId: string;
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  pincode: string;
  streetAddress: string;
  city: string;
  state: string;
  type: 'home' | 'work';
}

export interface Order {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  total: number;
  address: ShippingAddress;
  paymentMethod: string;
  paymentRef?: string;
  status: 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered';
}

interface ShopContextType {
  products: Product[];
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;

  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  appliedCoupon: { code: string; discountAmount: number } | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  orders: Order[];
  placeOrder: (address: ShippingAddress, paymentMethod: string, paymentRef?: string) => Order;

  selectedGender: 'all' | 'men' | 'women';
  setSelectedGender: (gender: 'all' | 'men' | 'women') => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isOrderHistoryOpen: boolean;
  setIsOrderHistoryOpen: (open: boolean) => void;
  selectedProductModal: Product | null;
  setSelectedProductModal: (product: Product | null) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(PRODUCTS);
  
  // Auth state persisted in localStorage
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('twixes_user');
    return saved ? JSON.parse(saved) : { name: "Aarav Sharma", email: "aarav@example.com" };
  });

  // Cart state persisted in localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('twixes_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('twixes_wishlist');
    return saved ? JSON.parse(saved) : ["twx-m-01", "twx-w-02"];
  });

  // Coupon state
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountAmount: number } | null>(null);

  // Orders history
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('twixes_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Filters state
  const [selectedGender, setSelectedGender] = useState<'all' | 'men' | 'women'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState<boolean>(false);
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);

  useEffect(() => {
    localStorage.setItem('twixes_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('twixes_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('twixes_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('twixes_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('twixes_orders', JSON.stringify(orders));
  }, [orders]);

  const login = (email: string) => {
    const username = email.split('@')[0];
    const formattedName = username.charAt(0).toUpperCase() + username.slice(1);
    const loggedUser = { name: formattedName, email };
    setUser(loggedUser);
    toast({
      title: "Welcome Back!",
      description: `Logged in as ${loggedUser.name}`,
    });
    return true;
  };

  const signup = (name: string, email: string) => {
    const newUser = { name, email };
    setUser(newUser);
    toast({
      title: "Account Created!",
      description: `Welcome to TWIXES, ${name}!`,
    });
    return true;
  };

  const logout = () => {
    setUser(null);
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
  };

  const addToCart = (product: Product, size: string, color: string, quantity = 1) => {
    const cartItemId = `${product.id}-${size}-${color}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { cartItemId, product, size, color, quantity }];
    });

    toast({
      title: "Added to Bag",
      description: `${product.name} (${size}) added to your shopping bag.`,
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    toast({
      title: "Item Removed",
      description: "Item removed from shopping bag.",
    });
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.cartItemId === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const updated = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      
      toast({
        title: exists ? "Removed from Wishlist" : "Saved to Wishlist",
        description: exists ? "Product removed from your saved items." : "Product added to your wishlist.",
      });

      return updated;
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const applyCoupon = (code: string) => {
    const upper = code.trim().toUpperCase();
    if (!COUPONS[upper]) {
      toast({
        title: "Invalid Coupon",
        description: "Coupon code is invalid or expired. Try 'MYNTRA20' or 'TWIXES100'",
        variant: "destructive",
      });
      return false;
    }

    const value = COUPONS[upper];
    let discountAmount = 0;
    
    const bagSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    if (upper === "MYNTRA20" || upper === "POWERLOOK10") {
      discountAmount = Math.round((bagSubtotal * value) / 100);
    } else {
      discountAmount = value;
    }

    setAppliedCoupon({ code: upper, discountAmount });
    toast({
      title: "Coupon Applied!",
      description: `You saved ₹${discountAmount} with code ${upper}`,
    });
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    toast({
      title: "Coupon Removed",
      description: "Discount code removed from your bag.",
    });
  };

  const placeOrder = (address: ShippingAddress, paymentMethod: string, paymentRef?: string): Order => {
    const bagSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
    const deliveryFee = bagSubtotal > 1499 ? 0 : 99;
    const total = Math.max(0, bagSubtotal - discountAmount + deliveryFee);

    const newOrder: Order = {
      orderId: `TWX-IN-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      items: [...cart],
      subtotal: bagSubtotal,
      discountAmount,
      deliveryFee,
      total,
      address,
      paymentMethod,
      paymentRef: paymentRef || `UPI-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      status: 'Confirmed',
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        user,
        login,
        signup,
        logout,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        orders,
        placeOrder,
        selectedGender,
        setSelectedGender,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        isCartOpen,
        setIsCartOpen,
        isAuthOpen,
        setIsAuthOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isOrderHistoryOpen,
        setIsOrderHistoryOpen,
        selectedProductModal,
        setSelectedProductModal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
