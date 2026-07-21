import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useParams, Link } from "react-router-dom";
import ProductModal from "@/components/ProductModal";
import AuthModal from "@/components/AuthModal";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import OrderHistoryModal from "@/components/OrderHistoryModal";
import ChatWidget from "@/components/ChatWidget";
import { HelpCircle, RefreshCw, Truck, BookOpen, Mail, Info } from "lucide-react";

export const AboutUsPage = () => (
  <div className="min-h-screen bg-background text-foreground antialiased font-inter">
    <Header />
    <main className="pt-28 pb-16 container mx-auto px-4 lg:px-8 max-w-4xl space-y-6">
      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground">
        <Info className="w-4 h-4 text-foreground" /> ABOUT TWIXES HUB
      </div>
      <h1 className="text-4xl font-black uppercase tracking-tight font-poppins">OUR STORY & VISION</h1>
      <p className="text-sm text-muted-foreground leading-relaxed">
        TWIXES HUB is an Indian high-fashion & professional workwear label engineered for modern individuals who demand timeless luxury tailoring, clean minimalist design, and uncompromised quality.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <div className="bg-card p-6 rounded-xl border border-border space-y-2">
          <h3 className="font-black text-sm uppercase">PREMIUM FABRICS</h3>
          <p className="text-xs text-muted-foreground">100% Giza Egyptian cottons, Super 130s merino wools, and 6A Mulberry silk.</p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border space-y-2">
          <h3 className="font-black text-sm uppercase">CRAFTED IN INDIA</h3>
          <p className="text-xs text-muted-foreground">Designed and manufactured with precision in India for global standards.</p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border space-y-2">
          <h3 className="font-black text-sm uppercase">FAIR TRANSPARENT PRICES</h3>
          <p className="text-xs text-muted-foreground">Direct-to-consumer prices starting at ₹799 up to ₹7,999.</p>
        </div>
      </div>
    </main>
    <Footer />
    <ProductModal /><AuthModal /><CartDrawer /><CheckoutModal /><OrderHistoryModal /><ChatWidget />
  </div>
);

export const ContactUsPage = () => (
  <div className="min-h-screen bg-background text-foreground antialiased font-inter">
    <Header />
    <main className="pt-28 pb-16 container mx-auto px-4 lg:px-8 max-w-4xl space-y-6">
      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground">
        <Mail className="w-4 h-4 text-foreground" /> CUSTOMER CARE
      </div>
      <h1 className="text-4xl font-black uppercase tracking-tight font-poppins">GET IN TOUCH</h1>
      <p className="text-sm text-muted-foreground">Have questions about your order, sizing, or custom corporate bulk orders? Our team is ready to help 24/7.</p>
      
      <div className="bg-card p-8 rounded-xl border border-border space-y-4 max-w-lg">
        <div>
          <label className="text-xs font-black uppercase tracking-wider block mb-1">Your Name</label>
          <input type="text" placeholder="Enter your full name" className="w-full border border-border rounded px-4 py-2 text-xs bg-background focus:outline-none" />
        </div>
        <div>
          <label className="text-xs font-black uppercase tracking-wider block mb-1">Email Address</label>
          <input type="email" placeholder="name@example.com" className="w-full border border-border rounded px-4 py-2 text-xs bg-background focus:outline-none" />
        </div>
        <div>
          <label className="text-xs font-black uppercase tracking-wider block mb-1">Message</label>
          <textarea rows={4} placeholder="How can we help you?" className="w-full border border-border rounded px-4 py-2 text-xs bg-background focus:outline-none"></textarea>
        </div>
        <button onClick={() => alert('Thank you! Your inquiry has been submitted successfully.')} className="w-full bg-foreground text-background font-black text-xs uppercase tracking-widest py-3 rounded shadow">
          SEND MESSAGE
        </button>
      </div>
    </main>
    <Footer />
    <ProductModal /><AuthModal /><CartDrawer /><CheckoutModal /><OrderHistoryModal /><ChatWidget />
  </div>
);

export const FAQsPage = () => (
  <div className="min-h-screen bg-background text-foreground antialiased font-inter">
    <Header />
    <main className="pt-28 pb-16 container mx-auto px-4 lg:px-8 max-w-4xl space-y-6">
      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground">
        <HelpCircle className="w-4 h-4 text-foreground" /> HELP CENTER
      </div>
      <h1 className="text-4xl font-black uppercase tracking-tight font-poppins">FREQUENTLY ASKED QUESTIONS</h1>
      
      <div className="space-y-4 pt-4">
        <div className="bg-card p-6 rounded-xl border border-border space-y-2">
          <h3 className="font-black text-sm uppercase">How long does shipping take across India?</h3>
          <p className="text-xs text-muted-foreground">Standard delivery takes 2–4 business days across all major metro cities in India. Remote locations take 4–6 days.</p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border space-y-2">
          <h3 className="font-black text-sm uppercase">What payment methods are supported?</h3>
          <p className="text-xs text-muted-foreground">We accept Google Pay, PhonePe, Paytm, BHIM UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery (COD).</p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border space-y-2">
          <h3 className="font-black text-sm uppercase">What is the return policy?</h3>
          <p className="text-xs text-muted-foreground">We offer a 14-day hassle-free return and exchange policy with free door-step pickup.</p>
        </div>
      </div>
    </main>
    <Footer />
    <ProductModal /><AuthModal /><CartDrawer /><CheckoutModal /><OrderHistoryModal /><ChatWidget />
  </div>
);

export const ReturnsPage = () => (
  <div className="min-h-screen bg-background text-foreground antialiased font-inter">
    <Header />
    <main className="pt-28 pb-16 container mx-auto px-4 lg:px-8 max-w-4xl space-y-6">
      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground">
        <RefreshCw className="w-4 h-4 text-foreground" /> RETURNS & REFUNDS
      </div>
      <h1 className="text-4xl font-black uppercase tracking-tight font-poppins">14-DAY EASY RETURNS POLICY</h1>
      <p className="text-sm text-muted-foreground leading-relaxed">
        If you are not 100% satisfied with your purchase, you can return or exchange any item within 14 days of delivery. Items must be unworn with original tags attached.
      </p>
    </main>
    <Footer />
    <ProductModal /><AuthModal /><CartDrawer /><CheckoutModal /><OrderHistoryModal /><ChatWidget />
  </div>
);

export const BlogPage = () => (
  <div className="min-h-screen bg-background text-foreground antialiased font-inter">
    <Header />
    <main className="pt-28 pb-16 container mx-auto px-4 lg:px-8 max-w-4xl space-y-6">
      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground">
        <BookOpen className="w-4 h-4 text-foreground" /> STYLE GUIDE & EDITORIAL
      </div>
      <h1 className="text-4xl font-black uppercase tracking-tight font-poppins">TWIXES STYLE GUIDE 2026</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
          <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop" alt="Suiting Guide" className="w-full h-48 object-cover" />
          <div className="p-6 space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">FASHION EDITORIAL</span>
            <h3 className="text-lg font-black uppercase">Mastering Executive Power Tailoring</h3>
            <p className="text-xs text-muted-foreground">How to pair double-breasted blazers with non-iron Giza cotton dress shirts.</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
          <img src="https://images.unsplash.com/photo-1542272604-780c96856592?q=80&w=800&auto=format&fit=crop" alt="Baggy Jeans Guide" className="w-full h-48 object-cover" />
          <div className="p-6 space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">STREETWEAR EDITORIAL</span>
            <h3 className="text-lg font-black uppercase">The Anatomy of 90s Baggy Rigid Denim</h3>
            <p className="text-xs text-muted-foreground">Styling 14oz rigid denim with cropped fleece hoodies for everyday luxury.</p>
          </div>
        </div>
      </div>
    </main>
    <Footer />
    <ProductModal /><AuthModal /><CartDrawer /><CheckoutModal /><OrderHistoryModal /><ChatWidget />
  </div>
);
