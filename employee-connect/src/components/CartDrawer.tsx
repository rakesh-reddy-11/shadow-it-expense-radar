import { useState } from 'react';
import { useShop } from '@/context/ShopContext';
import { X, Trash2, Plus, Minus, Tag, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CartDrawer = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateQuantity,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    setIsCheckoutOpen,
  } = useShop();

  const [couponCode, setCouponCode] = useState('');

  if (!isCartOpen) return null;

  const bagMRP = cart.reduce((sum, item) => sum + item.product.originalPrice * item.quantity, 0);
  const bagSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const bagDiscount = bagMRP - bagSubtotal;
  const couponDiscount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const deliveryFee = bagSubtotal > 1499 || cart.length === 0 ? 0 : 99;
  const totalPayable = Math.max(0, bagSubtotal - couponDiscount + deliveryFee);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim()) {
      applyCoupon(couponCode);
      setCouponCode('');
    }
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end animate-fade-in">
      <div className="bg-card text-card-foreground w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-border relative">
        
        {/* Header */}
        <div className="p-4 lg:p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-extrabold uppercase tracking-tight">
              Shopping Bag ({cart.reduce((sum, item) => sum + item.quantity, 0)})
            </h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-secondary/70 px-4 py-2 text-xs border-b border-border/60 flex items-center justify-between">
          {bagSubtotal >= 1499 ? (
            <span className="text-emerald-600 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Congratulations! You unlocked FREE Shipping!
            </span>
          ) : (
            <span>
              Add <strong className="text-primary">₹{(1499 - bagSubtotal).toLocaleString('en-IN')}</strong> more for FREE Shipping
            </span>
          )}
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4" />
              <h3 className="text-lg font-bold">Your Bag is Empty</h3>
              <p className="text-xs text-muted-foreground mt-1 max-w-xs mx-auto">
                Explore our streetwear drops and add your favorite oversized tees, cargos, and jackets.
              </p>
              <Button
                onClick={() => setIsCartOpen(false)}
                className="mt-6 bg-primary text-primary-foreground text-xs uppercase font-bold px-6"
              >
                Shop New Arrivals
              </Button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartItemId}
                className="flex gap-4 p-3 rounded-lg border border-border/60 bg-card/60 relative group"
              >
                {/* Thumbnail */}
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-24 object-cover rounded-md bg-muted flex-shrink-0"
                />

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold line-clamp-1 pr-6">{item.product.name}</h4>
                    <div className="flex gap-3 text-[11px] text-muted-foreground mt-1">
                      <span>Size: <strong className="text-foreground">{item.size}</strong></span>
                      {item.color && (
                        <span>Color: <strong className="text-foreground">{item.color}</strong></span>
                      )}
                    </div>
                  </div>

                  {/* Quantity & Price */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-border rounded-md">
                      <button
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="p-1 hover:bg-secondary text-muted-foreground hover:text-foreground"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="p-1 hover:bg-secondary text-muted-foreground hover:text-foreground"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-extrabold text-foreground block">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      {item.product.originalPrice > item.product.price && (
                        <span className="text-[10px] text-muted-foreground line-through">
                          ₹{(item.product.originalPrice * item.quantity).toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => removeFromCart(item.cartItemId)}
                  className="absolute top-2 right-2 text-muted-foreground hover:text-rose-500 transition-colors"
                  title="Remove Item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer / Summary section */}
        {cart.length > 0 && (
          <div className="p-4 lg:p-6 border-t border-border bg-card/90 backdrop-blur-md space-y-4">
            
            {/* Coupon Code Section */}
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/30 p-2.5 rounded-lg text-xs">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold">
                    <Tag className="w-4 h-4" />
                    <span>Coupon '{appliedCoupon.code}' Applied (-₹{appliedCoupon.discountAmount})</span>
                  </div>
                  <button onClick={removeCoupon} className="text-xs text-rose-500 font-bold underline">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code (MYNTRA20, TWIXES100)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 bg-background border border-border text-xs rounded-lg px-3 py-2 uppercase font-semibold focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <Button type="submit" size="sm" variant="outline" className="text-xs font-bold">
                    Apply
                  </Button>
                </form>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-1.5 text-xs text-muted-foreground pt-1">
              <div className="flex justify-between">
                <span>Total MRP</span>
                <span className="line-through">₹{bagMRP.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-emerald-600">
                <span>Bag Discount</span>
                <span>-₹{bagDiscount.toLocaleString('en-IN')}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-600">
                  <span>Coupon Discount</span>
                  <span>-₹{appliedCoupon.discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span>{deliveryFee === 0 ? <strong className="text-emerald-600 uppercase font-bold">Free</strong> : `₹${deliveryFee}`}</span>
              </div>

              <div className="flex justify-between text-sm font-black text-foreground pt-2 border-t border-border">
                <span>Total Amount</span>
                <span>₹{totalPayable.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <Button
              onClick={handleProceedCheckout}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold uppercase py-6 tracking-wider shadow-lg"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

      </div>
    </div>
  );
};

export default CartDrawer;
