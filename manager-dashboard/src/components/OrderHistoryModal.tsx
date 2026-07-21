import { useShop } from '@/context/ShopContext';
import { X, Package, Calendar, CheckCircle2, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

const OrderHistoryModal = () => {
  const { isOrderHistoryOpen, setIsOrderHistoryOpen, orders, user, logout } = useShop();

  if (!isOrderHistoryOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-card text-card-foreground w-full max-w-2xl rounded-xl shadow-2xl border border-border overflow-hidden relative max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 lg:p-6 border-b border-border flex items-center justify-between bg-card/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold">{user ? user.name : 'Account Profile'}</h2>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
          </div>
          
          <button
            onClick={() => setIsOrderHistoryOpen(false)}
            className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orders Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Package className="w-4 h-4 text-primary" /> My Orders ({orders.length})
            </h3>
            {user && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  logout();
                  setIsOrderHistoryOpen(false);
                }}
                className="text-xs text-rose-500 hover:text-rose-600 hover:bg-rose-500/10"
              >
                <LogOut className="w-3.5 h-3.5 mr-1" /> Logout
              </Button>
            )}
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-sm font-bold">No Past Orders Found</p>
              <p className="text-xs text-muted-foreground mt-1">
                You haven't placed any streetwear orders yet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.orderId}
                  className="bg-card border border-border/80 rounded-xl p-4 space-y-3 shadow-sm hover:border-border transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/40 pb-3">
                    <div>
                      <span className="text-xs font-black text-foreground block">{order.orderId}</span>
                      <span className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3" /> {order.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="bg-emerald-500/10 text-emerald-600 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div key={item.cartItemId} className="flex items-center gap-3 text-xs">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-10 h-12 object-cover rounded bg-muted"
                        />
                        <div className="flex-1">
                          <p className="font-bold line-clamp-1">{item.product.name}</p>
                          <p className="text-[10px] text-muted-foreground">Qty: {item.quantity} • Size: {item.size}</p>
                        </div>
                        <span className="font-bold text-foreground">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>

                  {/* Footer Details */}
                  <div className="pt-2 border-t border-border/40 flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">Paid via: <strong className="text-foreground">{order.paymentMethod}</strong></span>
                    <span className="font-extrabold text-foreground">Total: ₹{order.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default OrderHistoryModal;
