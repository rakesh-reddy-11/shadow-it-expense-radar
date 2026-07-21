import { Instagram, Twitter, Facebook, Youtube, ShieldCheck, Truck, RefreshCw, Smartphone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        
        {/* Trust features banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 mb-12 border-b border-border/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase">Express All India Delivery</h4>
              <p className="text-[11px] text-muted-foreground">Free shipping on orders above ₹1,499</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase">Instant UPI Gateway</h4>
              <p className="text-[11px] text-muted-foreground">Google Pay, PhonePe, Paytm & QR</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sky-500/10 text-sky-600 flex items-center justify-center font-bold">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase">7 Days Easy Return</h4>
              <p className="text-[11px] text-muted-foreground">Hassle-free doorstep exchange</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase">100% Genuine Apparel</h4>
              <p className="text-[11px] text-muted-foreground">Heavyweight fabrics & premium fit</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
            <a href="/" className="text-3xl font-black tracking-tighter">
              TWIXES <span className="text-primary text-xs uppercase font-bold">IN</span>
            </a>
            <p className="text-muted-foreground mt-4 text-xs max-w-xs leading-relaxed">
              Premium Indian streetwear inspired by contemporary culture. Boxy fits, tactical cargos, and heavyweight graphic tees in Indian Rupees (₹).
            </p>
            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Men's Wear */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-foreground">Men's Collection</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><a href="#shop" className="hover:text-foreground">Oversized T-Shirts</a></li>
              <li><a href="#shop" className="hover:text-foreground">Cubano Collar Shirts</a></li>
              <li><a href="#shop" className="hover:text-foreground">Tactical Cargo Pants</a></li>
              <li><a href="#shop" className="hover:text-foreground">Relaxed Straight Jeans</a></li>
              <li><a href="#shop" className="hover:text-foreground">Heavyweight Fleece Hoodies</a></li>
            </ul>
          </div>

          {/* Women's Wear */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-foreground">Women's Collection</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><a href="#shop" className="hover:text-foreground">Cropped Street Tees</a></li>
              <li><a href="#shop" className="hover:text-foreground">Parachute Pants</a></li>
              <li><a href="#shop" className="hover:text-foreground">Ribbed Corset Tops</a></li>
              <li><a href="#shop" className="hover:text-foreground">Vintage Denim Jackets</a></li>
              <li><a href="#shop" className="hover:text-foreground">Accessories & Bags</a></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-foreground">Customer Care</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">Order Tracking</a></li>
              <li><a href="#" className="hover:text-foreground">UPI Payment Guide</a></li>
              <li><a href="#" className="hover:text-foreground">Shipping & Delivery Policy</a></li>
              <li><a href="#" className="hover:text-foreground">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-foreground">Contact Support (India)</a></li>
            </ul>
          </div>

          {/* Coupons & Rewards */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-foreground">Active Coupons</h4>
            <div className="space-y-2 text-[11px]">
              <div className="bg-secondary/70 p-2 rounded border border-border/40">
                <span className="font-bold text-primary block">MYNTRA20</span>
                <span className="text-muted-foreground">Get 20% OFF on all items</span>
              </div>
              <div className="bg-secondary/70 p-2 rounded border border-border/40">
                <span className="font-bold text-primary block">TWIXES100</span>
                <span className="text-muted-foreground">Flat ₹100 Instant Discount</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2026 TWIXES India Apparel Pvt Ltd. All rights reserved.</p>
          
          {/* Payment Badges */}
          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="bg-emerald-500/10 text-emerald-600 px-2 py-1 rounded font-bold">UPI</span>
            <span className="bg-primary/10 text-primary px-2 py-1 rounded font-bold">GPay</span>
            <span className="bg-purple-500/10 text-purple-600 px-2 py-1 rounded font-bold">PhonePe</span>
            <span className="bg-sky-500/10 text-sky-600 px-2 py-1 rounded font-bold">Paytm</span>
            <span className="bg-amber-500/10 text-amber-600 px-2 py-1 rounded font-bold">Visa / Mastercard</span>
            <span className="bg-muted px-2 py-1 rounded font-bold">COD</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
