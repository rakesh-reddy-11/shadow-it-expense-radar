import { useState } from 'react';
import { useShop, ShippingAddress, Order } from '@/context/ShopContext';
import { X, CheckCircle, QrCode, CreditCard, ShieldCheck, ArrowRight, Truck, Check, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CheckoutModal = () => {
  const { isCheckoutOpen, setIsCheckoutOpen, cart, appliedCoupon, placeOrder, user } = useShop();

  const [step, setStep] = useState<'address' | 'payment' | 'processing' | 'success'>('address');

  // Address State
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: user?.name || 'Aarav Sharma',
    phone: '9876543210',
    pincode: '400001',
    streetAddress: 'Flat 402, Skyline Residency, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    type: 'home',
  });

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'upi_app' | 'upi_id' | 'upi_qr' | 'card' | 'cod'>('upi_app');
  const [selectedUpiApp, setSelectedUpiApp] = useState<string>('Google Pay');
  const [vpaId, setVpaId] = useState<string>('aarav@okaxis');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!isCheckoutOpen) return null;

  const bagSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const couponDiscount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const deliveryFee = bagSubtotal > 1499 ? 0 : 99;
  const codFee = paymentMethod === 'cod' ? 49 : 0;
  const totalPayable = Math.max(0, bagSubtotal - couponDiscount + deliveryFee + codFee);

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleSimulatePayment = () => {
    setStep('processing');
    
    // Simulate backend payment authorization delay (1.8s)
    setTimeout(() => {
      let ref = '';
      if (paymentMethod.startsWith('upi')) {
        ref = `UPI-NPCI-${Math.floor(100000000000 + Math.random() * 900000000000)}`;
      } else if (paymentMethod === 'card') {
        ref = `CARD-TXN-${Math.floor(10000000 + Math.random() * 90000000)}`;
      } else {
        ref = `COD-PENDING-${Math.floor(100000 + Math.random() * 900000)}`;
      }

      const order = placeOrder(
        address,
        paymentMethod === 'upi_app'
          ? `UPI (${selectedUpiApp})`
          : paymentMethod === 'upi_id'
          ? `UPI ID (${vpaId})`
          : paymentMethod === 'upi_qr'
          ? 'UPI QR Code'
          : paymentMethod === 'card'
          ? 'Credit/Debit Card'
          : 'Cash on Delivery',
        ref
      );

      setCompletedOrder(order);
      setStep('success');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-card text-card-foreground w-full max-w-2xl rounded-xl shadow-2xl border border-border overflow-hidden relative max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 lg:p-6 border-b border-border flex items-center justify-between bg-card/80">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-primary block">
              Secure Checkout
            </span>
            <h2 className="text-xl font-bold tracking-tight">
              {step === 'address' && '1. Shipping & Delivery Address'}
              {step === 'payment' && '2. Payment Method (UPI / Cards / COD)'}
              {step === 'processing' && 'Authorizing Payment...'}
              {step === 'success' && 'Order Successfully Placed! 🎉'}
            </h2>
          </div>
          
          {step !== 'processing' && (
            <button
              onClick={() => {
                setIsCheckoutOpen(false);
                setStep('address');
              }}
              className="p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* STEP 1: ADDRESS */}
          {step === 'address' && (
            <form onSubmit={handleProceedToPayment} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={address.fullName}
                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                    className="w-full bg-background border border-border text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Mobile Number (For Delivery SMS) *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    className="w-full bg-background border border-border text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={address.pincode}
                    onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                    className="w-full bg-background border border-border text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full bg-background border border-border text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    className="w-full bg-background border border-border text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Street Address / House No. / Landmark *
                </label>
                <textarea
                  required
                  rows={2}
                  value={address.streetAddress}
                  onChange={(e) => setAddress({ ...address, streetAddress: e.target.value })}
                  className="w-full bg-background border border-border text-sm rounded-lg p-3 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Address Type</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                    <input
                      type="radio"
                      name="addressType"
                      checked={address.type === 'home'}
                      onChange={() => setAddress({ ...address, type: 'home' })}
                      className="accent-primary"
                    />
                    Home (All Day Delivery)
                  </label>
                  <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                    <input
                      type="radio"
                      name="addressType"
                      checked={address.type === 'work'}
                      onChange={() => setAddress({ ...address, type: 'work' })}
                      className="accent-primary"
                    />
                    Office (Delivery 10 AM - 6 PM)
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-between items-center">
                <div>
                  <span className="text-xs text-muted-foreground block">Order Total:</span>
                  <span className="text-lg font-extrabold text-foreground">₹{totalPayable.toLocaleString('en-IN')}</span>
                </div>
                <Button type="submit" className="bg-primary text-primary-foreground font-bold text-xs uppercase px-6 py-5">
                  Proceed to Payment <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </form>
          )}

          {/* STEP 2: PAYMENT METHOD (UPI focus) */}
          {step === 'payment' && (
            <div className="space-y-6">
              
              {/* Payment Methods Selection */}
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                  Select Payment Gateway:
                </span>

                {/* Option 1: Instant UPI Apps */}
                <div
                  onClick={() => setPaymentMethod('upi_app')}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'upi_app' ? 'border-primary bg-primary/5' : 'border-border/60 hover:border-border'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-black">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">UPI Apps (Instant Pay)</h4>
                        <p className="text-xs text-muted-foreground">Google Pay, PhonePe, Paytm, BHIM</p>
                      </div>
                    </div>
                    {paymentMethod === 'upi_app' && <Check className="w-5 h-5 text-primary" />}
                  </div>

                  {paymentMethod === 'upi_app' && (
                    <div className="mt-4 pt-4 border-t border-border/40 grid grid-cols-4 gap-2">
                      {['Google Pay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                        <button
                          key={app}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedUpiApp(app);
                          }}
                          className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all ${
                            selectedUpiApp === app
                              ? 'bg-foreground text-background border-foreground shadow-sm'
                              : 'bg-card text-muted-foreground border-border'
                          }`}
                        >
                          {app}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Option 2: Enter UPI ID */}
                <div
                  onClick={() => setPaymentMethod('upi_id')}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'upi_id' ? 'border-primary bg-primary/5' : 'border-border/60 hover:border-border'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-sky-500/10 text-sky-600 flex items-center justify-center font-black">
                        @
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Enter UPI ID / VPA</h4>
                        <p className="text-xs text-muted-foreground">e.g. mobile@ybl, username@okaxis</p>
                      </div>
                    </div>
                    {paymentMethod === 'upi_id' && <Check className="w-5 h-5 text-primary" />}
                  </div>

                  {paymentMethod === 'upi_id' && (
                    <div className="mt-4 pt-4 border-t border-border/40 space-y-2">
                      <input
                        type="text"
                        placeholder="yourname@upi"
                        value={vpaId}
                        onChange={(e) => setVpaId(e.target.value)}
                        className="w-full bg-background border border-border text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary font-mono"
                      />
                    </div>
                  )}
                </div>

                {/* Option 3: UPI QR Code Scan */}
                <div
                  onClick={() => setPaymentMethod('upi_qr')}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'upi_qr' ? 'border-primary bg-primary/5' : 'border-border/60 hover:border-border'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-600 flex items-center justify-center font-black">
                        <QrCode className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Scan & Pay with UPI QR Code</h4>
                        <p className="text-xs text-muted-foreground">Scan QR code using any UPI app on your phone</p>
                      </div>
                    </div>
                    {paymentMethod === 'upi_qr' && <Check className="w-5 h-5 text-primary" />}
                  </div>

                  {paymentMethod === 'upi_qr' && (
                    <div className="mt-4 pt-4 border-t border-border/40 flex items-center gap-4">
                      <div className="w-24 h-24 bg-white p-2 rounded-lg border border-border shadow flex items-center justify-center">
                        <QrCode className="w-20 h-20 text-black" />
                      </div>
                      <div className="text-xs space-y-1">
                        <p className="font-bold text-foreground">Scan using GPay, PhonePe, or Paytm</p>
                        <p className="text-muted-foreground">Amount: <strong>₹{totalPayable.toLocaleString('en-IN')}</strong></p>
                        <span className="inline-block bg-amber-500/10 text-amber-600 font-bold px-2 py-0.5 rounded text-[10px]">
                          QR Code Active for 05:00 mins
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Option 4: Credit / Debit Card */}
                <div
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-border/60 hover:border-border'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Credit / Debit Card</h4>
                        <p className="text-xs text-muted-foreground">Visa, Mastercard, RuPay, Maestro</p>
                      </div>
                    </div>
                    {paymentMethod === 'card' && <Check className="w-5 h-5 text-primary" />}
                  </div>
                </div>

                {/* Option 5: Cash on Delivery */}
                <div
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-border/60 hover:border-border'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted text-muted-foreground flex items-center justify-center font-bold">
                        ₹
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Cash on Delivery (COD)</h4>
                        <p className="text-xs text-muted-foreground">Pay cash when item is delivered (+₹49 handling fee)</p>
                      </div>
                    </div>
                    {paymentMethod === 'cod' && <Check className="w-5 h-5 text-primary" />}
                  </div>
                </div>

              </div>

              {/* Order Pay Summary */}
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-xs text-muted-foreground block">Total Payable Amount:</span>
                  <span className="text-xl font-extrabold text-foreground">₹{totalPayable.toLocaleString('en-IN')}</span>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setStep('address')} className="text-xs font-bold">
                    Back
                  </Button>

                  <Button
                    onClick={handleSimulatePayment}
                    className="bg-emerald-600 text-white hover:bg-emerald-700 font-extrabold text-xs uppercase px-6 py-5 shadow-lg"
                  >
                    <ShieldCheck className="w-4 h-4 mr-2" /> Pay ₹{totalPayable.toLocaleString('en-IN')} Now
                  </Button>
                </div>
              </div>

            </div>
          )}

          {/* STEP 3: PROCESSING ANIMATION */}
          {step === 'processing' && (
            <div className="py-20 text-center space-y-6">
              <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              <div>
                <h3 className="text-xl font-bold">Connecting to Bank & UPI Network...</h3>
                <p className="text-xs text-muted-foreground mt-2">
                  Please do not refresh or press back. Simulating NPCI instant authorization.
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS RECEIPT */}
          {step === 'success' && completedOrder && (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-500/5">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-2xl font-black text-foreground">Payment Successful!</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Order ID: <strong className="text-foreground">{completedOrder.orderId}</strong>
                </p>
              </div>

              {/* Order Summary Receipt Box */}
              <div className="bg-secondary/60 p-4 rounded-xl text-left border border-border/60 text-xs space-y-3">
                <div className="flex justify-between border-b border-border/40 pb-2">
                  <span className="text-muted-foreground">Transaction Reference:</span>
                  <span className="font-mono font-bold text-foreground">{completedOrder.paymentRef}</span>
                </div>

                <div className="flex justify-between border-b border-border/40 pb-2">
                  <span className="text-muted-foreground">Payment Mode:</span>
                  <span className="font-bold text-foreground">{completedOrder.paymentMethod}</span>
                </div>

                <div className="flex justify-between border-b border-border/40 pb-2">
                  <span className="text-muted-foreground">Delivery To:</span>
                  <span className="font-bold text-foreground text-right">{completedOrder.address.fullName}, {completedOrder.address.city} ({completedOrder.address.pincode})</span>
                </div>

                <div className="flex justify-between font-bold text-sm text-foreground pt-1">
                  <span>Amount Paid:</span>
                  <span className="text-emerald-600">₹{completedOrder.total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex justify-center gap-3">
                <Button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setStep('address');
                  }}
                  className="bg-primary text-primary-foreground font-bold text-xs uppercase px-8"
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default CheckoutModal;
