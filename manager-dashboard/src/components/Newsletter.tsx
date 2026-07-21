import { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="py-20 bg-card border-t border-border">
      <div className="container mx-auto px-4 text-center max-w-xl space-y-4">
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground block font-montserrat">
          TWIXES HUB NEWSLETTER
        </span>

        <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-foreground font-poppins">
          STAY UPDATED WITH NEW ARRIVALS
        </h2>

        <p className="text-xs text-muted-foreground uppercase tracking-widest">
          Subscribe to receive exclusive access to drop releases, secret sales & editorial lookbooks.
        </p>

        {isSubscribed ? (
          <div className="p-4 bg-emerald-50 text-emerald-800 rounded-lg flex items-center justify-center gap-2 text-xs font-bold uppercase animate-fade-in border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Thank you! You are now subscribed to TWIXES HUB releases.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2 pt-4">
            <div className="relative w-full">
              <Mail className="w-4 h-4 text-muted-foreground absolute left-4 top-3.5" />
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-background border border-border rounded px-4 py-3 pl-11 text-xs text-foreground focus:outline-none focus:border-foreground"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto bg-foreground text-background hover:bg-neutral-800 text-xs font-black uppercase tracking-[0.2em] px-8 py-3 rounded shadow transition-all whitespace-nowrap"
            >
              SUBSCRIBE
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Newsletter;
