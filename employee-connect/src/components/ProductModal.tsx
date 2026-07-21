import { useState, useEffect } from 'react';
import { useShop } from '@/context/ShopContext';
import { X, Heart, MapPin, ChevronDown, ChevronUp, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ProductModal = () => {
  const { selectedProductModal, setSelectedProductModal, addToCart, toggleWishlist, isInWishlist, setIsCheckoutOpen } = useShop();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [pincode, setPincode] = useState<string>('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);
  const [activeAccordion, setActiveAccordion] = useState<'desc' | 'comp' | 'care' | null>('desc');

  useEffect(() => {
    if (selectedProductModal) {
      setSelectedSize(selectedProductModal.sizes[0] || 'M');
      setSelectedColor(selectedProductModal.colors[0]?.name || '');
      setPincodeStatus(null);
    }
  }, [selectedProductModal]);

  if (!selectedProductModal) return null;

  const product = selectedProductModal;
  const inWishlist = isInWishlist(product.id);

  const handlePincodeCheck = () => {
    if (pincode.trim().length === 6 && /^\d+$/.test(pincode)) {
      setPincodeStatus(`Available! Express Delivery to ${pincode} by ${new Date(Date.now() + 3 * 86400000).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}.`);
    } else {
      setPincodeStatus('Please enter a valid 6-digit Indian Pincode.');
    }
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, 1);
    setSelectedProductModal(null);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-end p-0 md:p-4 overflow-y-auto animate-fade-in">
      <div className="bg-background text-foreground w-full max-w-2xl h-full md:h-[94vh] shadow-2xl border-l border-border flex flex-col justify-between relative overflow-hidden">
        
        {/* Header Bar */}
        <div className="p-4 md:p-6 border-b border-border/60 flex items-center justify-between bg-background z-20">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground block">
              {product.brand}
            </span>
            <span className="text-[10px] font-mono text-muted-foreground">{product.referenceCode || 'REF. 0491/220'}</span>
          </div>

          <button
            onClick={() => setSelectedProductModal(null)}
            className="p-2 text-foreground hover:text-muted-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Gallery & Info Body */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          
          {/* Main Image Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="aspect-[3/4] bg-muted overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.hoverImage && (
              <div className="aspect-[3/4] bg-muted overflow-hidden hidden sm:block">
                <img src={product.hoverImage} alt={product.name} className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Product Title & Price */}
          <div className="space-y-2 pt-2">
            <h2 className="text-xl md:text-2xl font-serif-zara font-bold uppercase tracking-tight text-foreground">
              {product.name}
            </h2>

            <div className="flex items-baseline gap-3">
              <span className="text-lg font-bold text-foreground">
                ₹{product.price.toLocaleString('en-IN')}.00
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}.00
                </span>
              )}
              <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5">
                INCL. VAT & TAXES
              </span>
            </div>
          </div>

          {/* Size Selector (Zara Minimalist Style) */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
              <span>SELECT SIZE</span>
              <button className="text-muted-foreground underline hover:text-foreground">FIND YOUR SIZE</button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`py-3 text-xs font-bold uppercase border transition-all ${
                    selectedSize === sz
                      ? 'bg-black text-white border-black shadow-sm'
                      : 'bg-background text-foreground border-border hover:border-black'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Pincode Delivery Check */}
          <div className="bg-secondary/40 p-4 border border-border/60 space-y-2 text-xs">
            <span className="font-bold uppercase tracking-wider block flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> CHECK DELIVERY AVAILABILITY IN INDIA
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                placeholder="ENTER 6-DIGIT PINCODE (e.g. 400001)"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="flex-1 bg-background border border-border text-xs uppercase px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
              />
              <Button size="sm" onClick={handlePincodeCheck} variant="outline" className="text-xs font-bold uppercase">
                CHECK
              </Button>
            </div>
            {pincodeStatus && (
              <p className={`text-[11px] font-medium mt-1 ${pincodeStatus.includes('Available') ? 'text-emerald-600' : 'text-rose-500'}`}>
                {pincodeStatus}
              </p>
            )}
          </div>

          {/* Expandable Accordions (Zara Signature Details) */}
          <div className="border-t border-border pt-2 divide-y divide-border text-xs uppercase font-bold tracking-wider">
            
            {/* Description */}
            <div>
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'desc' ? null : 'desc')}
                className="w-full py-3 flex justify-between items-center text-left"
              >
                <span>DESCRIPTION</span>
                {activeAccordion === 'desc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {activeAccordion === 'desc' && (
                <div className="pb-4 text-xs font-normal normal-case text-muted-foreground leading-relaxed">
                  {product.description}
                </div>
              )}
            </div>

            {/* Composition */}
            <div>
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'comp' ? null : 'comp')}
                className="w-full py-3 flex justify-between items-center text-left"
              >
                <span>COMPOSITION & MATERIALS</span>
                {activeAccordion === 'comp' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {activeAccordion === 'comp' && (
                <div className="pb-4 text-xs font-normal normal-case text-muted-foreground">
                  {product.composition || '100% Premium Sustainable Fabric'}
                </div>
              )}
            </div>

            {/* Care */}
            <div>
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'care' ? null : 'care')}
                className="w-full py-3 flex justify-between items-center text-left"
              >
                <span>CARE INSTRUCTIONS</span>
                {activeAccordion === 'care' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {activeAccordion === 'care' && (
                <div className="pb-4 text-xs font-normal normal-case text-muted-foreground">
                  {product.careInstruction || 'Machine wash at max 30ºC/86ºF gentle cycle. Do not bleach.'}
                </div>
              )}
            </div>

          </div>

          {/* Trust Highlights */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border/40 text-[10px] text-center text-muted-foreground uppercase font-bold tracking-wider">
            <div className="flex flex-col items-center gap-1">
              <Truck className="w-4 h-4 text-foreground" />
              <span>FREE DELIVERY ₹1499+</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <RotateCcw className="w-4 h-4 text-foreground" />
              <span>7 DAYS RETURNS</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-foreground" />
              <span>AUTHENTIC GUARANTEE</span>
            </div>
          </div>

        </div>

        {/* Sticky Bottom Action Bar (Zara Signature) */}
        <div className="p-4 md:p-6 border-t border-border bg-background flex gap-3 z-20">
          <Button
            onClick={() => addToCart(product, selectedSize, selectedColor, 1)}
            className="flex-1 bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase py-6 tracking-[0.25em]"
          >
            ADD TO BAG — ₹{product.price.toLocaleString('en-IN')}.00
          </Button>

          <Button
            onClick={handleBuyNow}
            variant="outline"
            className="px-6 py-6 text-xs font-bold uppercase tracking-[0.2em] border-black"
          >
            BUY NOW
          </Button>

          <Button
            onClick={() => toggleWishlist(product.id)}
            variant="outline"
            className={`p-4 h-auto ${inWishlist ? 'text-rose-600 border-rose-600' : ''}`}
          >
            <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
          </Button>
        </div>

      </div>
    </div>
  );
};

export default ProductModal;
